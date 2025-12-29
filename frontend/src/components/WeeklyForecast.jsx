/**
 * WeeklyForecast component for displaying 7-day forecast
 * @param {Object} weather - Current weather data (will be extended with forecast)
 * @param {string} unit - Temperature unit
 * @param {Function} convertTemperature - Function to convert temperature
 */
const WeeklyForecast = ({ weather, unit, convertTemperature }) => {
  if (!weather) {
    return (
      <div className='bg-white rounded-xl shadow-sm p-6'>
        <p className='text-gray-400 text-center'>No forecast data available</p>
      </div>
    );
  }

  // Mock forecast data (will be replaced with actual API data)
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const forecastData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return {
      day: days[date.getDay()],
      icon: weather.icon, // Will use actual forecast icon
      min: convertTemperature(weather.temperature - 5 - i),
      max: convertTemperature(weather.temperature + 2 + i),
    };
  });

  const unitSymbol = unit === 'fahrenheit' ? '°F' : '°C';

  const getWeatherIcon = (icon) => {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  };

  return (
    <div className='bg-white rounded-xl shadow-sm p-6'>
      <div className='flex gap-3 overflow-x-auto pb-2'>
        {forecastData.map((day, index) => (
          <div
            key={index}
            className='flex-shrink-0 w-24 bg-gray-50 rounded-lg p-4 text-center'
          >
            <p className='text-sm text-gray-600 mb-2'>{day.day}</p>
            <img
              src={getWeatherIcon(day.icon)}
              alt='weather'
              className='w-12 h-12 mx-auto mb-2'
            />
            <div className='flex items-center justify-center gap-1 text-sm'>
              <span className='font-semibold text-gray-900'>
                {day.max}
                {unitSymbol}
              </span>
              <span className='text-gray-500'>
                {day.min}
                {unitSymbol}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyForecast;
