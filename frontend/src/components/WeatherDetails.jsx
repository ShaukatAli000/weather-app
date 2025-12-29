/**
 * WeatherDetails component for displaying detailed weather metrics
 * @param {Object} weather - Weather data object
 */
const WeatherDetails = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className='bg-white rounded-xl shadow-lg p-6'>
      <h3 className='text-xl font-semibold text-gray-800 mb-4'>
        Weather Details
      </h3>
      <div className='grid grid-cols-2 gap-4'>
        <div className='p-4 bg-gray-50 rounded-lg'>
          <p className='text-sm text-gray-600 mb-1'>Humidity</p>
          <p className='text-2xl font-bold text-gray-800'>
            {weather.humidity}%
          </p>
        </div>
        <div className='p-4 bg-gray-50 rounded-lg'>
          <p className='text-sm text-gray-600 mb-1'>Wind Speed</p>
          <p className='text-2xl font-bold text-gray-800'>
            {weather.windSpeed} km/h
          </p>
        </div>
        {weather.feelsLike && (
          <div className='p-4 bg-gray-50 rounded-lg'>
            <p className='text-sm text-gray-600 mb-1'>Feels Like</p>
            <p className='text-2xl font-bold text-gray-800'>
              {weather.feelsLike}°C
            </p>
          </div>
        )}
        {weather.pressure && (
          <div className='p-4 bg-gray-50 rounded-lg'>
            <p className='text-sm text-gray-600 mb-1'>Pressure</p>
            <p className='text-2xl font-bold text-gray-800'>
              {weather.pressure} hPa
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherDetails;
