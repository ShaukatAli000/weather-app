import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetches weather data for a given city
 * @param {string} city - City name to search for
 * @returns {Promise} Weather data
 */
export const getWeather = async (city) => {
  if (!city || city.trim() === '') {
    throw new Error('City name is required');
  }
  const response = await api.get('/api/weather', {
    params: { city: city.trim() },
  });
  return response.data;
};

/**
 * Fetches search history (last 10 searches)
 * @returns {Promise} Search history array
 */
export const getHistory = async () => {
  const response = await api.get('/api/history');
  return response.data.history;
};
