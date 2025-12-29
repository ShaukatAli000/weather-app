import { useState } from 'react';
import { getWeather } from './services/api';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeeklyForecast from './components/WeeklyForecast';
import TodayHighlights from './components/TodayHighlights';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('week'); // 'today' or 'week'
  const [unit, setUnit] = useState('celsius'); // 'celsius' or 'fahrenheit'

  /**
   * Fetches weather data for a city
   */
  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);

    try {
      const data = await getWeather(city);
      setWeather(data);
    } catch (err) {
      let errorMessage = 'Failed to fetch weather data. Please try again.';

      if (err.response?.status === 400) {
        errorMessage =
          err.response.data?.message ||
          'Invalid request. Please check your input.';
      } else if (err.response?.status === 404) {
        errorMessage =
          err.response.data?.message ||
          `City "${city}" not found. Please check the spelling.`;
      } else if (err.response?.status === 503) {
        errorMessage =
          err.response.data?.message ||
          'Weather service is temporarily unavailable.';
      } else if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message === 'Network Error') {
        errorMessage = 'Network error. Please check your connection.';
      }

      setError(errorMessage);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const convertTemperature = (temp) => {
    if (unit === 'fahrenheit') {
      return Math.round((temp * 9) / 5 + 32);
    }
    return temp;
  };

  return (
    <div className='min-h-screen bg-gray-50'>
      <div className='max-w-7xl mx-auto px-4 py-6'>
        {/* Two Panel Layout */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
          {/* Left Panel - Current Weather */}
          <div className='lg:col-span-1 space-y-6'>
            {/* Search Bar */}
            <div className='mb-6'>
              <SearchBar onSearch={handleSearch} isLoading={loading} />
            </div>

            {error && (
              <ErrorMessage
                message={error}
                onRetry={() => error && handleSearch(error.split('"')[1] || '')}
              />
            )}

            {/* Weather Card */}
            {loading ? (
              <Loader />
            ) : (
              <WeatherCard
                weather={weather}
                unit={unit}
                convertTemperature={convertTemperature}
              />
            )}
          </div>

          {/* Right Panel - Forecast & Highlights */}
          <div className='lg:col-span-2 space-y-6'>
            {/* Top Bar with Toggles */}
            <div className='bg-white rounded-xl shadow-sm p-4 flex items-center justify-between'>
              <div className='flex gap-2'>
                <button
                  onClick={() => setViewMode('today')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    viewMode === 'today'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Today
                </button>
                <button
                  onClick={() => setViewMode('week')}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    viewMode === 'week'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Week
                </button>
              </div>

              <div className='flex items-center gap-4'>
                {/* Temperature Unit Toggle */}
                <div className='flex items-center gap-2 bg-gray-100 rounded-lg p-1'>
                  <button
                    onClick={() => setUnit('celsius')}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                      unit === 'celsius'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600'
                    }`}
                  >
                    °C
                  </button>
                  <button
                    onClick={() => setUnit('fahrenheit')}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                      unit === 'fahrenheit'
                        ? 'bg-white text-gray-900 shadow-sm'
                        : 'text-gray-600'
                    }`}
                  >
                    °F
                  </button>
                </div>

                {/* User Profile Placeholder */}
                <div className='w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center'>
                  <svg
                    className='w-6 h-6 text-gray-600'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Weekly Forecast */}
            {viewMode === 'week' && (
              <WeeklyForecast
                weather={weather}
                unit={unit}
                convertTemperature={convertTemperature}
              />
            )}

            {/* Today's Highlights */}
            <TodayHighlights weather={weather} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
