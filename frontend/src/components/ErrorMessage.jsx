/**
 * ErrorMessage component for displaying error messages
 * @param {string} message - Error message to display
 * @param {Function} onRetry - Optional retry callback function
 */
const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className='bg-red-50 border border-red-200 rounded-lg p-4 mb-4'>
      <div className='flex items-center'>
        <svg
          className='h-5 w-5 text-red-500 mr-2'
          fill='none'
          strokeLinecap='round'
          strokeLinejoin='round'
          strokeWidth='2'
          viewBox='0 0 24 24'
          stroke='currentColor'
        >
          <path d='M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'></path>
        </svg>
        <p className='text-red-700 flex-1'>{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className='ml-4 text-red-700 hover:text-red-900 underline text-sm'
          >
            Retry
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
