import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiArrowRight } from 'react-icons/fi';
import { propertyAPI } from '../services/api';
import PropertyCard from '../components/PropertyCard';
import LoadingSpinner from '../components/LoadingSpinner';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const heroImagesRef = useRef(null);
  const aboutRef = useRef(null);

  const heroImages = [
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
  ];

  useEffect(() => {
    fetchProperties();

    if (heroImagesRef.current) {
      const images = heroImagesRef.current.children;
      gsap.fromTo(
        images,
        { opacity: 0, scale: 0.8, rotation: -5 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1,
          stagger: 0.15,
          ease: 'power3.out',
        }
      );
    }

    if (aboutRef.current) {
      gsap.fromTo(
        aboutRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top 80%',
          },
        }
      );
    }
  }, []);

  const fetchProperties = async () => {
    try {
      const { data } = await propertyAPI.getAll({ page: 1, limit: 10 });
      setProperties(data.properties);
      setHasMore(data.page < data.pages);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  const loadMore = async () => {
    try {
      const nextPage = page + 1;
      const { data } = await propertyAPI.getAll({ page: nextPage, limit: 10 });
      setProperties((prev) => [...prev, ...data.properties]);
      setPage(nextPage);
      setHasMore(data.page < data.pages);
    } catch {
      // silently fail
    }
  };

  const categoryCards = [
    {
      category: 'House',
      title: 'Beautiful Houses',
      description: 'Spacious houses with modern architecture and premium amenities.',
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
      reverse: false,
    },
    {
      category: 'Flat',
      title: 'Cozy Flats',
      description: 'Comfortable flats perfect for families and professionals.',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600',
      reverse: true,
    },
    {
      category: 'Land',
      title: 'Prime Land',
      description: 'Investment opportunities in premium locations.',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600',
      reverse: false,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="h-[60vh] sm:h-[70vh] lg:min-h-screen flex items-center gradient-primary pt-16 sm:pt-20 pb-0 sm:pb-0 rounded-b-3xl overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-row gap-4 lg:gap-12 items-center h-full">
            {/* Left Side - Text */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="w-1/2 text-left"
            >
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl sm:text-3xl lg:text-5xl xl:text-6xl font-bold mb-2 sm:mb-6 leading-tight"
              >
                Find Your{' '}
                <span className="gradient-text">Dream Home</span>{' '}
                With Us
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-gray-400 text-[10px] sm:text-base lg:text-xl mb-3 sm:mb-8 max-w-xl"
              >
                Discover the perfect property that matches your lifestyle. From beautiful
                houses to prime lands, we have it all.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-8 py-1.5 sm:py-4 rounded-lg sm:rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white text-xs sm:text-base font-medium hover:from-primary-500 hover:to-primary-600 transition-all group"
                >
                  Contact Us
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Side - Single image */}
            <div ref={heroImagesRef} className="w-1/2 h-full">
              <div className="relative overflow-hidden rounded-xl h-full">
                <img
                  src={heroImages[0]}
                  alt="Property"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-4 sm:py-8 px-4 sm:px-8">
        <div className="w-full text-center bg-[#2a1f0a] rounded-3xl py-8 sm:py-12 border border-accent-500/20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-lg sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-6"
          >
            About <span className="gradient-text">Sweet Home</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-xs sm:text-sm lg:text-lg leading-relaxed px-4 sm:px-12"
          >
            Sweet Home is your trusted partner in finding the perfect property. We
            connect buyers with their dream homes through quality listings and expert
            guidance. Let us help you find not just a house, but a place to call home.
          </motion.p>
        </div>
      </section>

      {/* Category Cards */}
      <section className="py-8 sm:py-12 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {categoryCards.map((card, index) => (
              <motion.div
                key={card.category}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-dark-950 border border-primary-900/20 rounded-2xl overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm mb-4">
                    {card.description}
                  </p>
                  <Link
                    to={`/${card.category.toLowerCase()}`}
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-medium hover:from-primary-500 hover:to-primary-600 transition-all group/btn"
                  >
                    More
                    <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Properties */}
      <section className="py-16 sm:py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center mb-8 sm:mb-12"
          >
            Latest <span className="gradient-text">Properties</span>
          </motion.h2>

          {loading ? (
            <LoadingSpinner text="Loading properties..." />
          ) : (
            <>
              <div className="space-y-6 sm:space-y-8">
                {properties.map((property, index) => (
                  <PropertyCard
                    key={property._id}
                    property={property}
                    index={index}
                    reverse={index % 2 === 1}
                  />
                ))}
              </div>

              {properties.length === 0 && (
                <p className="text-center text-gray-500 py-12">
                  No properties available yet.
                </p>
              )}

              {hasMore && (
                <div className="text-center mt-10 sm:mt-12">
                  <button
                    onClick={loadMore}
                    className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl border border-primary-700 text-primary-500 font-medium hover:bg-primary-700 hover:text-white transition-all"
                  >
                    Load More
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
