import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi';

const About = () => {
  return (
    <div className="min-h-screen bg-dark-950 pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="gradient-text">Sweet Home</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Sweet Home is a leading real estate company dedicated to helping you find
            the perfect property. With over a decade of experience, we have connected
            thousands of families with their dream homes. Our commitment to quality,
            transparency, and customer satisfaction sets us apart in the industry. We
            offer a wide range of properties including luxury houses, comfortable
            flats, and prime land in the most sought-after locations. Our team of
            experienced professionals is always ready to guide you through every step
            of your property journey, ensuring a smooth and hassle-free experience.
          </p>
        </motion.div>

        {/* Office Location */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-dark-900 border border-primary-900/20 rounded-2xl p-8 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <FiMapPin className="text-primary-500" />
            Our Office
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <p className="text-gray-400">
                <strong className="text-white">Address:</strong>
                <br />
                42/B Gulshan Avenue
                <br />
                Gulshan-1, Floor 8
                <br />
                Dhaka 1212, Bangladesh
              </p>
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-gray-400">
                  <FiPhone className="text-primary-500" />
                  +880 1712-345678
                </p>
                <p className="flex items-center gap-2 text-gray-400">
                  <FiMail className="text-primary-500" />
                  info@sweethome.com.bd
                </p>
                <p className="flex items-center gap-2 text-gray-400">
                  <FiClock className="text-primary-500" />
                  Mon - Sat: 9:00 AM - 6:00 PM
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8966345678!2d90.4012!3d23.7937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755676d2e8e1e1b%3A0x1234567890abcdef!2sGulshan%20Avenue%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1635959291286!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                title="Office Location"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
