const express = require('express');
const axios = require('axios');
const Search = require('../models/Search');
const router = express.Router();

/**
 * GET /api/weather?city=cityName
 * Fetches weather data for a city and saves search history
 */
router.get('/', async (req, res) => {
  try {
    const { city } = req.query;

    if (!city || city.trim() === '') {
      return res.status(400).json({
        error: 'City name is required',
        message: 'Please provide a city name in the query parameter',
      });
    }

    const cityName = city.trim();
    const apiKey = process.env.WEATHER_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'Server configuration error',
        message: 'Weather API key is not configured',
      });
    }

    // Fetch weather data from OpenWeatherMap API
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      cityName
    )}&appid=${apiKey}&units=metric`;

    let weatherResponse;
    try {
      weatherResponse = await axios.get(weatherUrl);
    } catch (error) {
      if (error.response?.status === 404) {
        return res.status(404).json({
          error: 'City not found',
          message: `Could not find weather data for "${cityName}". Please check the city name and try again.`,
        });
      }

      if (error.response?.status === 401) {
        return res.status(500).json({
          error: 'API authentication failed',
          message:
            'Invalid weather API key. Please check server configuration.',
        });
      }

      throw error;
    }

    const weatherData = weatherResponse.data;

    // Format response
    const formattedData = {
      city: weatherData.name,
      temperature: Math.round(weatherData.main.temp),
      condition: weatherData.weather[0].main,
      description: weatherData.weather[0].description,
      humidity: weatherData.main.humidity,
      windSpeed: Math.round(weatherData.wind?.speed * 3.6 || 0), // Convert m/s to km/h
      country: weatherData.sys.country,
      icon: weatherData.weather[0].icon,
      feelsLike: Math.round(weatherData.main.feels_like),
      pressure: weatherData.main.pressure,
    };

    // Save search to history (async, don't wait)
    Search.create({ city: cityName }).catch((err) => {
      console.error('Error saving search history:', err);
    });

    res.json(formattedData);
  } catch (error) {
    console.error('Weather API error:', error);

    if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
      return res.status(503).json({
        error: 'Service unavailable',
        message:
          'Unable to connect to weather service. Please try again later.',
      });
    }

    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to fetch weather data. Please try again later.',
    });
  }
});

module.exports = router;
