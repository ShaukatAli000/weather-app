import { useState } from 'react';

/**
 * SearchBar component for city search input
 * @param {Function} onSearch - Callback function when search is triggered
 * @param {boolean} isLoading - Loading state
 */
const SearchBar = ({ onSearch, isLoading = false }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() && !isLoading) {
      onSearch(city.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className='w-full'>
      <div className='relative'>
        <input
          type='text'
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder='Search for places...'
          className='w-full px-4 py-3 pl-12 pr-12 rounded-lg border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm'
          disabled={isLoading}
        />
        <div className='absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none'>
          <svg
            className='h-5 w-5 text-gray-400'
            fill='none'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'></path>
          </svg>
        </div>
        <button
          type='submit'
          disabled={isLoading || !city.trim()}
          className='absolute inset-y-0 right-0 pr-4 flex items-center'
        >
          {isLoading ? (
            <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-blue-500'></div>
          ) : (
            <svg
              className='h-5 w-5 text-gray-400 hover:text-blue-500 transition-colors'
              fill='none'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15'></path>
            </svg>
          )}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;
