import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  return (
    <div className="min-h-screen bg-dark-950 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-gray-400 text-lg">
            We'd love to hear from you. Reach out to us anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            {/* Map */}
            <div className="bg-dark-900 border border-primary-900/20 rounded-2xl overflow-hidden h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343008!2d-74.00425878459418!3d40.74076794379132!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sGoogle!5e0!3m2!1sen!2sus!4v1635959291286!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                title="Office Location"
              />
            </div>

            {/* Phone Numbers */}
            <div className="bg-dark-900 border border-primary-900/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FiPhone className="text-primary-500" />
                Phone Numbers
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-3 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  +880 1712-345678
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  +880 1812-345679
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-primary-500" />
                  +880 1912-345680
                </li>
              </ul>
            </div>

            {/* Email Addresses */}
            <div className="bg-dark-900 border border-primary-900/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <FiMail className="text-primary-500" />
                Email Addresses
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-3 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-accent-500" />
                   info@sweethome.com.bd
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-accent-500" />
                  sales@sweethome.com
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-accent-500" />
                  support@sweethome.com
                </li>
                <li className="flex items-center gap-3 text-gray-400">
                  <span className="w-2 h-2 rounded-full bg-accent-500" />
                  admin@sweethome.com
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div className="bg-dark-900 border border-primary-900/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
                >
                  <FaFacebook size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
                >
                  <FaTwitter size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
                >
                  <FaInstagram size={20} />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center text-gray-400 hover:bg-primary-700 hover:text-white transition-all"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Office Location Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-dark-900 border border-primary-900/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <FiMapPin className="text-primary-500" />
                Our Office
              </h3>
              <div className="space-y-4 text-gray-400">
                <p>
                  <strong className="text-white">Address:</strong>
                  <br />
                  42/B Gulshan Avenue
                  <br />
                  Gulshan-1, Floor 8
                  <br />
                  Dhaka 1212, Bangladesh
                </p>
                <p>
                  <strong className="text-white">Working Hours:</strong>
                  <br />
                  Monday - Saturday: 9:00 AM - 6:00 PM
                  <br />
                  Sunday: Closed
                </p>
                <p>
                  <strong className="text-white">General Inquiries:</strong>
                  <br />
                  Call us at +1 (234) 567-890
                  <br />
                  Or email info@sweethome.com
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
