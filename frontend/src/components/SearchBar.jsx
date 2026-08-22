import { useState } from 'react';
import { FiSearch, FiChevronDown } from 'react-icons/fi';

const SearchBar = ({ onSearch, onFilter }) => {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [sort, setSort] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const locations = [
    'Dhaka',
    'Chittagong',
    'Sylhet',
    'Rajshahi',
    'Khulna',
    'Barishal',
    'Rangpur',
    'Comilla',
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch({ search, location, sort });
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { search, location, sort, [key]: value };
    if (key === 'location') setLocation(value);
    if (key === 'sort') setSort(value);
    onFilter(newFilters);
  };

  return (
    <div className="bg-dark-900 border border-primary-900/20 rounded-2xl p-4 md:p-6 mb-8">
      <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title..."
            className="w-full bg-dark-800 border border-primary-900/30 rounded-xl pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-600 transition-colors"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden flex items-center justify-center gap-2 px-4 py-3 bg-dark-800 border border-primary-900/30 rounded-xl text-gray-400 hover:text-white"
        >
          Filters
          <FiChevronDown
            className={`transition-transform ${showFilters ? 'rotate-180' : ''}`}
          />
        </button>

        <div
          className={`flex flex-col md:flex-row gap-4 ${
            showFilters ? 'block' : 'hidden md:flex'
          }`}
        >
          <div className="relative">
            <select
              value={location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
              className="appearance-none bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:border-primary-600 transition-colors cursor-pointer"
            >
              <option value="">All Locations</option>
              {locations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>

          <div className="relative">
            <select
              value={sort}
              onChange={(e) => handleFilterChange('sort', e.target.value)}
              className="appearance-none bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 pr-10 text-white focus:outline-none focus:border-primary-600 transition-colors cursor-pointer"
            >
              <option value="">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
            <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-medium hover:from-primary-500 hover:to-primary-600 transition-all"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
