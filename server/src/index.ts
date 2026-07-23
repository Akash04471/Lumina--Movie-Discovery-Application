import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import axios from 'axios';
import { PrismaClient } from '@prisma/client';
import path from 'path';

// Load env vars from the root .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

const app = express();
const port = process.env.PORT || 3000;
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

if (!TMDB_API_KEY) {
  console.warn('WARNING: TMDB_API_KEY is not set in environment variables.');
}

// Axios instance for TMDb
const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Proxy route: Popular Movies
app.get('/api/movies/popular', async (req, res) => {
  try {
    const page = req.query.page || 1;
    const response = await tmdbApi.get('/movie/popular', { params: { page } });
    res.json(response.data);
  } catch (error: any) {
    console.error('Error fetching popular movies:', error.message);
    res.status(500).json({ error: 'Failed to fetch popular movies from TMDb' });
  }
});

// Proxy route: Search Movies
app.get('/api/movies/search', async (req, res) => {
  try {
    const { query, page = 1 } = req.query;
    if (!query) {
      return res.status(400).json({ error: 'Query parameter is required' });
    }
    const response = await tmdbApi.get('/search/movie', { params: { query, page } });
    res.json(response.data);
  } catch (error: any) {
    console.error('Error searching movies:', error.message);
    res.status(500).json({ error: 'Failed to search movies from TMDb' });
  }
});

// Proxy route: Movie Details with credits and similar movies
app.get('/api/movies/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const response = await tmdbApi.get(`/movie/${id}`, {
      params: { append_to_response: 'credits,similar' },
    });
    res.json(response.data);
  } catch (error: any) {
    console.error('Error fetching movie details:', error.message);
    if (error.response?.status === 404) {
      return res.status(404).json({ error: 'Movie not found' });
    }
    res.status(500).json({ error: 'Failed to fetch movie details from TMDb' });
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
  console.log(`Server listening on port ${port}`);
});
