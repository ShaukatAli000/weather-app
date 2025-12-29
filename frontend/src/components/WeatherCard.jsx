/**
 * WeatherCard component for displaying main weather information (Left Panel)
 * @param {Object} weather - Weather data object
 * @param {string} unit - Temperature unit ('celsius' or 'fahrenheit')
 * @param {Function} convertTemperature - Function to convert temperature
 */
const WeatherCard = ({ weather, unit, convertTemperature }) => {
  if (!weather) {
    return (
      <div className='bg-white rounded-xl shadow-sm p-8 flex items-center justify-center min-h-[400px]'>
        <p className='text-gray-400'>Search for a city to see weather</p>
      </div>
    );
  }

  const getWeatherIcon = (icon) => {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  const formatDate = () => {
    const now = new Date();
    const days = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    const day = days[now.getDay()];
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    return `${day}, ${hours}:${minutes}`;
  };

  const temp = convertTemperature(weather.temperature);
  const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  return (
    <div className='bg-white rounded-xl shadow-sm p-6 space-y-6'>
      {/* Weather Icon and Temperature */}
      <div className='flex flex-col items-center text-center space-y-4'>
        <img
          src={getWeatherIcon(weather.icon)}
          alt={weather.condition}
          className='w-40 h-40'
        />
        <div>
          <h2 className='text-7xl font-bold text-gray-900 mb-2'>
            {temp}
            {unitSymbol}
          </h2>
          <p className='text-gray-600 text-lg'>{formatDate()}</p>
        </div>
      </div>

      {/* Weather Conditions */}
      <div className='space-y-3 pt-4 border-t border-gray-100'>
        <div className='flex items-center justify-center gap-2 text-gray-700'>
          <svg
            className='w-5 h-5 text-gray-500'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z'
            />
          </svg>
          <span className='text-lg font-medium'>{weather.condition}</span>
        </div>
        {weather.description && (
          <div className='flex items-center justify-center gap-2 text-gray-600'>
            <svg
              className='w-5 h-5 text-gray-500'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z'
              />
            </svg>
            <span className='text-sm capitalize'>{weather.description}</span>
            {weather.humidity && (
              <span className='text-sm'>• Rain - {weather.humidity}%</span>
            )}
          </div>
        )}
      </div>

      {/* City Card with Background */}
      <div className='relative rounded-xl overflow-hidden h-32 bg-gradient-to-br from-blue-400 to-purple-500'>
        <div className='absolute inset-0 bg-black bg-opacity-20'></div>
        <div className='absolute inset-0 flex items-center justify-center'>
          <p className='text-white text-xl font-semibold'>
            {weather.city}, {weather.country}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
