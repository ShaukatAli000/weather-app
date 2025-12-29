/**
 * TodayHighlights component for displaying weather highlights
 * @param {Object} weather - Weather data object
 */
const TodayHighlights = ({ weather }) => {
  if (!weather) {
    return (
      <div className='bg-white rounded-xl shadow-sm p-6'>
        <h3 className='text-xl font-semibold text-gray-800 mb-4'>
          Today's Highlights
        </h3>
        <p className='text-gray-400 text-center'>No data available</p>
      </div>
    );
  }

  // Calculate UV Index (mock, will use actual data)
  const uvIndex = 5;
  const uvLevel = uvIndex <= 3 ? 'Low' : uvIndex <= 6 ? 'Moderate' : 'High';

  // Wind direction (mock, will use actual data)
  const windDirection = 'WSW';

  // Sunrise/Sunset (mock, will use actual data)
  const sunrise = '6:35 AM';
  const sunset = '5:42 PM';

  // Air Quality (mock, will use actual data)
  const airQuality = 105;
  const airQualityLevel =
    airQuality <= 50
      ? 'Good'
      : airQuality <= 100
      ? 'Moderate'
      : airQuality <= 150
      ? 'Unhealthy'
      : 'Very Unhealthy';

  return (
    <div className='bg-white rounded-xl shadow-sm p-6'>
      <h3 className='text-xl font-semibold text-gray-800 mb-6'>
        Today's Highlights
      </h3>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {/* UV Index */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <p className='text-sm text-gray-600 mb-2'>UV Index</p>
          <div className='flex items-center justify-between mb-2'>
            <span className='text-3xl font-bold text-gray-900'>{uvIndex}</span>
            <span className='text-sm text-gray-500'>/12</span>
          </div>
          <div className='w-full bg-gray-200 rounded-full h-2'>
            <div
              className='bg-yellow-500 h-2 rounded-full'
              style={{ width: `${(uvIndex / 12) * 100}%` }}
            ></div>
          </div>
          <p className='text-xs text-gray-600 mt-2'>{uvLevel}</p>
        </div>

        {/* Wind Status */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <p className='text-sm text-gray-600 mb-2'>Wind Status</p>
          <p className='text-3xl font-bold text-gray-900 mb-2'>
            {weather.windSpeed} km/h
          </p>
          <div className='flex items-center gap-2'>
            <svg
              className='w-5 h-5 text-gray-600'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
              />
            </svg>
            <span className='text-sm text-gray-600'>{windDirection}</span>
          </div>
        </div>

        {/* Sunrise & Sunset */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <p className='text-sm text-gray-600 mb-3'>Sunrise & Sunset</p>
          <div className='space-y-2'>
            <div className='flex items-center gap-2'>
              <svg
                className='w-5 h-5 text-yellow-500'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z'
                />
              </svg>
              <span className='text-sm font-medium text-gray-900'>
                {sunrise}
              </span>
              <span className='text-xs text-gray-500'>-1m 46s</span>
            </div>
            <div className='flex items-center gap-2'>
              <svg
                className='w-5 h-5 text-yellow-500'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z'
                />
              </svg>
              <span className='text-sm font-medium text-gray-900'>
                {sunset}
              </span>
              <span className='text-xs text-gray-500'>+2m 22s</span>
            </div>
          </div>
        </div>

        {/* Humidity */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <p className='text-sm text-gray-600 mb-2'>Humidity</p>
          <p className='text-3xl font-bold text-gray-900 mb-2'>
            {weather.humidity}%
          </p>
          <div className='relative w-full bg-gray-200 rounded-full h-2'>
            <div
              className='bg-blue-500 h-2 rounded-full'
              style={{ width: `${weather.humidity}%` }}
            ></div>
          </div>
          <p className='text-xs text-gray-600 mt-2 flex items-center gap-1'>
            <span>Normal</span>
            <span>👍</span>
          </p>
        </div>

        {/* Visibility */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <p className='text-sm text-gray-600 mb-2'>Visibility</p>
          <p className='text-3xl font-bold text-gray-900 mb-2'>5.2 km</p>
          <p className='text-xs text-gray-600 flex items-center gap-1'>
            <span>Average</span>
            <span>😊</span>
          </p>
        </div>

        {/* Air Quality */}
        <div className='bg-gray-50 rounded-lg p-4'>
          <p className='text-sm text-gray-600 mb-2'>Air Quality</p>
          <p className='text-3xl font-bold text-gray-900 mb-2'>{airQuality}</p>
          <div className='relative w-full bg-gray-200 rounded-full h-2 mb-2'>
            <div
              className='bg-orange-500 h-2 rounded-full'
              style={{ width: `${Math.min((airQuality / 200) * 100, 100)}%` }}
            ></div>
          </div>
          <p className='text-xs text-gray-600 flex items-center gap-1'>
            <span>{airQualityLevel}</span>
            <span>👎</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default TodayHighlights;
