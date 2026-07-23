import axios from 'axios';
import type { MovieResponse, Favorite, Movie } from '../types/movie';

export const api = axios.create({
  baseURL: 'http://localhost:3000/api',
});

export const fetchPopularMovies = async (page: number = 1): Promise<MovieResponse> => {
  const response = await api.get<MovieResponse>(`/movies/popular`, {
    params: { page },
  });
  return response.data;
};

export const searchMovies = async (query: string, page: number = 1): Promise<MovieResponse> => {
  const response = await api.get<MovieResponse>(`/movies/search`, {
    params: { query, page },
  });
  return response.data;
};

export const fetchFavorites = async (): Promise<Favorite[]> => {
  const response = await api.get<Favorite[]>(`/favorites`);
  return response.data;
};

export const addFavorite = async (movie: { movieId: number; title: string; posterPath?: string | null }): Promise<Favorite> => {
  const response = await api.post<Favorite>(`/favorites`, movie);
  return response.data;
};

export const fetchMovieDetails = async (id: number | string): Promise<Movie> => {
  const response = await api.get<Movie>(`/movies/${id}`);
  return response.data;
};

export const removeFavorite = async (movieId: number): Promise<void> => {
  await api.delete(`/favorites/${movieId}`);
};
