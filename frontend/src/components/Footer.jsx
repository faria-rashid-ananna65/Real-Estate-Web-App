import { Link } from 'react-router-dom';
import { FiHome, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Land', path: '/land' },
    { name: 'Flat', path: '/flat' },
    { name: 'House', path: '/house' },
    { name: 'Contact', path: '/contact' },
    { name: 'Login', path: '/login' },
    { name: 'Register', path: '/register' },
  ];

  return (
    <footer className="bg-dark-950 border-t border-primary-900/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-6 lg:gap-8">
          {/* Logo & Description */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-3 sm:mb-4">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
                <FiHome className="text-white text-base sm:text-xl" />
              </div>
              <span className="text-lg sm:text-xl font-bold gradient-text">Sweet Home</span>
            </Link>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Find your dream property with Sweet Home. We offer the best real estate
              deals in town with premium locations and modern amenities.
            </p>
          </div>

          {/* Quick Links */}
          <div className="sm:col-span-1">
            <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h3>
            <ul className="grid grid-cols-2 gap-1 sm:space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 text-xs sm:text-sm hover:text-accent-400 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="sm:col-span-1">
            <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Contact Info</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2 sm:gap-3 text-gray-400 text-xs sm:text-sm">
                <FiMapPin className="text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="break-words">42/B Gulshan Avenue, Dhaka 1212</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3 text-gray-400 text-xs sm:text-sm">
                <FiPhone className="text-primary-500 flex-shrink-0" />
                <a href="tel:+8801712345678" className="hover:text-accent-400 transition-colors">
                  +880 1712-345678
                </a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3 text-gray-400 text-xs sm:text-sm">
                <FiMail className="text-primary-500 flex-shrink-0" />
                <a href="mailto:info@sweethome.com.bd" className="hover:text-accent-400 transition-colors break-all">
                  info@sweethome.com.bd
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="text-white font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Follow Us</h3>
            <div className="flex gap-3 sm:gap-3">
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
              >
                <FaFacebook size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
              >
                <FaTwitter size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
              >
                <FaInstagram size={16} />
              </a>
              <a
                href="#"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
              >
                <FaLinkedin size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-900/30 mt-8 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-gray-500 text-[10px] sm:text-sm">
            &copy; {new Date().getFullYear()} Sweet Home. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
