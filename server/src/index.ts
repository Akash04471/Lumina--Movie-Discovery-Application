import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { PrismaClient } from '@prisma/client';
import path from 'path';

// Load env vars from server/.env or root .env
dotenv.config({ path: path.join(__dirname, '../.env') });
dotenv.config({ path: path.join(__dirname, '../../.env') });

const TMDB_API_KEY = process.env.TMDB_API_KEY;

// Fail fast on startup if TMDB_API_KEY is missing
if (!TMDB_API_KEY || TMDB_API_KEY === 'your_tmdb_api_key_here') {
  console.error('\n❌ FATAL ERROR: Missing or invalid TMDB_API_KEY in environment variables (.env file).');
  console.error('Please provide a valid TMDb v3 API key in .env or server/.env before launching.\n');
  process.exit(1);
}

const app = express();
const port = process.env.PORT || 3000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

// Axios instance for TMDb with 10-second timeout
const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  timeout: 10000,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// Simple Rate-Limit-Friendly In-Memory Cache with TTL (5 minutes)
interface CacheEntry<T> {
  data: T;
  expiry: number;
}
const cache = new Map<string, CacheEntry<any>>();
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiry) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached<T>(key: string, data: T): void {
  cache.set(key, {
    data,
    expiry: Date.now() + CACHE_TTL_MS,
  });
}

// Enhanced Health check (pings TMDb /configuration)
app.get('/api/health', async (req, res) => {
  try {
    const tmdbResponse = await tmdbApi.get('/configuration');
    res.status(200).json({
      status: 'ok',
      tmdbConnected: true,
      imagesBaseUrl: tmdbResponse.data?.images?.secure_base_url,
    });
  } catch (error: any) {
    console.error('Health check TMDb ping failed:', error.response?.data || error.message);
    res.status(502).json({
      status: 'degraded',
      tmdbConnected: false,
      error: 'Failed to connect to TMDb API. Please check your TMDB_API_KEY.',
    });
  }
});

// Proxy route: Popular Movies (with 5 min cache)
app.get('/api/movies/popular', async (req, res) => {
  const page = req.query.page || '1';
  const cacheKey = `popular:${page}`;

  const cachedData = getCached(cacheKey);
  if (cachedData) {
    return res.json(cachedData);
  }

  try {
    const response = await tmdbApi.get('/movie/popular', { params: { page } });
    setCached(cacheKey, response.data);
    res.json(response.data);
  } catch (error: any) {
    console.error('Error fetching popular movies:', error.response?.data || error.message);
    const statusCode = error.response?.status || 502;
    res.status(statusCode).json({
      error: error.response?.data?.status_message || 'Failed to fetch popular movies from TMDb',
    });
  }
});

// Proxy route: Search Movies (with 5 min cache)
app.get('/api/movies/search', async (req, res) => {
  const { query, page = '1' } = req.query;
  if (!query) {
    return res.status(400).json({ error: 'Query parameter is required' });
  }

  const cacheKey = `search:${query}:${page}`;
  const cachedData = getCached(cacheKey);
  if (cachedData) {
    return res.json(cachedData);
  }

  try {
    const response = await tmdbApi.get('/search/movie', { params: { query, page } });
    setCached(cacheKey, response.data);
    res.json(response.data);
  } catch (error: any) {
    console.error('Error searching movies:', error.response?.data || error.message);
    const statusCode = error.response?.status || 502;
    res.status(statusCode).json({
      error: error.response?.data?.status_message || 'Failed to search movies from TMDb',
    });
  }
});

// Proxy route: Movie Details with credits and similar movies (with 5 min cache)
app.get('/api/movies/:id', async (req, res) => {
  const { id } = req.params;
  const cacheKey = `movie:${id}`;

  const cachedData = getCached(cacheKey);
  if (cachedData) {
    return res.json(cachedData);
  }

  try {
    const response = await tmdbApi.get(`/movie/${id}`, {
      params: { append_to_response: 'credits,similar' },
    });
    setCached(cacheKey, response.data);
    res.json(response.data);
  } catch (error: any) {
    console.error('Error fetching movie details:', error.response?.data || error.message);
    if (error.response?.status === 404) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    const statusCode = error.response?.status || 502;
    res.status(statusCode).json({
      error: error.response?.data?.status_message || 'Failed to fetch movie details from TMDb',
    });
  }
});

// Get all favorites
app.get('/api/favorites', async (req, res) => {
  try {
    const favorites = await prisma.favorite.findMany({
      orderBy: { addedAt: 'desc' },
    });
    res.json(favorites);
  } catch (error) {
    console.error('Error fetching favorites:', error);
    res.status(500).json({ error: 'Failed to fetch favorites' });
  }
});

// Add a favorite
app.post('/api/favorites', async (req, res) => {
  try {
    const { movieId, title, posterPath } = req.body;
    
    if (!movieId || !title) {
      return res.status(400).json({ error: 'movieId and title are required' });
    }

    const newFavorite = await prisma.favorite.create({
      data: {
        movieId: Number(movieId),
        title,
        posterPath,
      },
    });
    
    res.status(201).json(newFavorite);
  } catch (error: any) {
    console.error('Error adding favorite:', error);
    if (error.code === 'P2002') { // Prisma unique constraint violation
      return res.status(409).json({ error: 'Movie is already in favorites' });
    }
    res.status(500).json({ error: 'Failed to add favorite' });
  }
});

// Remove a favorite
app.delete('/api/favorites/:movieId', async (req, res) => {
  try {
    const movieId = Number(req.params.movieId);
    await prisma.favorite.delete({
      where: { movieId },
    });
    res.status(200).json({ message: 'Favorite removed successfully' });
  } catch (error: any) {
    console.error('Error removing favorite:', error);
    if (error.code === 'P2025') { // Record not found
      return res.status(404).json({ error: 'Favorite not found' });
    }
    res.status(500).json({ error: 'Failed to remove favorite' });
  }
});

app.listen(port, () => {
  console.log(`\n🚀 Server listening on port ${port}`);
  console.log(`✅ TMDb Proxy configured with key: ${TMDB_API_KEY.substring(0, 6)}...\n`);
});
