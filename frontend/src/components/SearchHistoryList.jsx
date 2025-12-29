/**
 * SearchHistoryList component for displaying recent searches
 * @param {Array} history - Array of search history items
 * @param {Function} onSelectCity - Callback when a city is selected from history
 */
const SearchHistoryList = ({ history = [], onSelectCity }) => {
  if (!history || history.length === 0) {
    return (
      <div className='bg-white rounded-xl shadow-lg p-6'>
        <h3 className='text-xl font-semibold text-gray-800 mb-4'>
          Recent Searches
        </h3>
        <p className='text-gray-500 text-sm'>No search history yet</p>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400)
      return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  return (
    <div className='bg-white rounded-xl shadow-lg p-6'>
      <h3 className='text-xl font-semibold text-gray-800 mb-4'>
        Recent Searches
      </h3>
      <ul className='space-y-2'>
        {history.map((item, index) => (
          <li
            key={index}
            onClick={() => onSelectCity(item.city)}
            className='flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors'
          >
            <span className='text-gray-800 font-medium'>{item.city}</span>
            <span className='text-sm text-gray-500'>
              {formatDate(item.searchedAt)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchHistoryList;
