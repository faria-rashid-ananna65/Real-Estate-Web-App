import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiArrowRight } from 'react-icons/fi';

const PropertyCard = ({ property, index, reverse = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex flex-col ${
        reverse ? 'md:flex-row-reverse' : 'md:flex-row'
      } bg-dark-900 border border-primary-900/20 rounded-2xl overflow-hidden hover:border-primary-700/50 transition-all duration-300 group`}
    >
      {/* Image */}
      <div className="md:w-1/2 relative overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-56 sm:h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary-700/80 text-white backdrop-blur-sm">
            {property.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="md:w-1/2 p-5 sm:p-6 md:p-8 flex flex-col justify-center">
        <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2 sm:mb-3 group-hover:text-accent-400 transition-colors">
          {property.title}
        </h3>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-3 sm:mb-4 line-clamp-3">
          {property.description}
        </p>

        <div className="space-y-1.5 sm:space-y-2 mb-4 sm:mb-6">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <FiMapPin className="text-primary-500 flex-shrink-0" />
            <span className="truncate">{property.location}</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <FiPhone className="text-primary-500 flex-shrink-0" />
            <span>{property.contact}</span>
          </div>
        </div>

        <Link
          to={`/${property.category.toLowerCase()}`}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-primary-600 to-primary-700 text-white text-sm font-medium hover:from-primary-500 hover:to-primary-600 transition-all w-fit group/btn"
        >
          More
          <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
