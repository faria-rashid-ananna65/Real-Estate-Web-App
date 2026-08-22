import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { propertyAPI } from '../services/api';
import PropertyCard from '../components/PropertyCard';
import SearchBar from '../components/SearchBar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const House = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState({});

  const fetchProperties = useCallback(async (pageNum = 1, currentFilters = {}) => {
    try {
      const { data } = await propertyAPI.getAll({
        category: 'House',
        page: pageNum,
        limit: 10,
        ...currentFilters,
      });
      if (pageNum === 1) {
        setProperties(data.properties);
      } else {
        setProperties((prev) => [...prev, ...data.properties]);
      }
      setHasMore(data.page < data.pages);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProperties();
  }, [fetchProperties]);

  const handleSearch = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
    setLoading(true);
    fetchProperties(1, newFilters);
  };

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
    setLoading(true);
    fetchProperties(1, newFilters);
  };

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchProperties(nextPage, filters);
  };

  return (
    <div className="min-h-screen bg-dark-950 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Perfect <span className="gradient-text">House</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Explore beautiful houses with modern amenities and stunning designs
          </p>
        </motion.div>

        <SearchBar onSearch={handleSearch} onFilter={handleFilter} />

        {loading ? (
          <LoadingSpinner text="Loading houses..." />
        ) : properties.length === 0 ? (
          <EmptyState message="No houses found matching your criteria" />
        ) : (
          <>
            <div className="space-y-8">
              {properties.map((property, index) => (
                <PropertyCard
                  key={property._id}
                  property={property}
                  index={index}
                  reverse={index % 2 === 1}
                />
              ))}
            </div>

            {hasMore && (
              <div className="text-center mt-12">
                <button
                  onClick={loadMore}
                  className="px-8 py-3 rounded-xl border border-primary-700 text-primary-500 font-medium hover:bg-primary-700 hover:text-white transition-all"
                >
                  Load More
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default House;
