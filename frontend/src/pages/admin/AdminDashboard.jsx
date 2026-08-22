import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMap, FiGrid, FiBox, FiPhone, FiMessageCircle } from 'react-icons/fi';
import { propertyAPI, contactAPI, messageAPI } from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    lands: 0,
    flats: 0,
    houses: 0,
    contacts: 0,
  });
  const [recentProperties, setRecentProperties] = useState([]);
  const [recentContacts, setRecentContacts] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [lands, flats, houses, contacts] = await Promise.all([
        propertyAPI.getAll({ category: 'Land', limit: 1 }),
        propertyAPI.getAll({ category: 'Flat', limit: 1 }),
        propertyAPI.getAll({ category: 'House', limit: 1 }),
        contactAPI.getAll(),
      ]);

      setStats({
        lands: lands.data.total,
        flats: flats.data.total,
        houses: houses.data.total,
        contacts: contacts.data.length,
      });

      setRecentProperties(lands.data.properties.slice(0, 3));
      setRecentContacts(contacts.data.slice(0, 3));
    } catch {
      // silently fail
    }
  };

  const statCards = [
    { name: 'Lands', value: stats.lands, icon: FiMap, color: 'from-green-600 to-green-700', path: '/admin/land' },
    { name: 'Flats', value: stats.flats, icon: FiGrid, color: 'from-blue-600 to-blue-700', path: '/admin/flat' },
    { name: 'Houses', value: stats.houses, icon: FiBox, color: 'from-purple-600 to-purple-700', path: '/admin/house' },
    { name: 'Contacts', value: stats.contacts, icon: FiPhone, color: 'from-accent-500 to-accent-600', path: '/admin/contact' },
  ];

  const quickActions = [
    { name: 'Add Land', icon: FiMap, path: '/admin/land', color: 'bg-green-700/20 text-green-400' },
    { name: 'Add Flat', icon: FiGrid, path: '/admin/flat', color: 'bg-blue-700/20 text-blue-400' },
    { name: 'Add House', icon: FiBox, path: '/admin/house', color: 'bg-purple-700/20 text-purple-400' },
    { name: 'View Messages', icon: FiMessageCircle, path: '/admin/chat', color: 'bg-primary-700/20 text-primary-400' },
  ];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold mb-2">
          Admin <span className="gradient-text">Dashboard</span>
        </h1>
        <p className="text-gray-400">Welcome back! Here's what's happening.</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, index) => (
          <motion.div
            key={card.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              to={card.path}
              className="block bg-dark-900 border border-primary-900/20 rounded-2xl p-6 hover:border-primary-700/50 transition-all group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <card.icon className="text-white" size={24} />
                </div>
              </div>
              <p className="text-3xl font-bold text-white">{card.value}</p>
              <p className="text-gray-400 text-sm">{card.name}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              to={action.path}
              className={`flex items-center gap-3 p-4 rounded-xl ${action.color} hover:opacity-80 transition-all`}
            >
              <action.icon size={20} />
              <span className="text-sm font-medium">{action.name}</span>
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-xl font-bold mb-4">Recent Properties</h2>
          <div className="bg-dark-900 border border-primary-900/20 rounded-2xl p-4 space-y-3">
            {recentProperties.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No properties yet</p>
            ) : (
              recentProperties.map((p) => (
                <div key={p._id} className="flex items-center gap-3 p-3 bg-dark-800 rounded-xl">
                  <img src={p.image} alt={p.title} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{p.title}</p>
                    <p className="text-gray-500 text-xs">{p.category}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-xl font-bold mb-4">Recent Contacts</h2>
          <div className="bg-dark-900 border border-primary-900/20 rounded-2xl p-4 space-y-3">
            {recentContacts.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No contacts yet</p>
            ) : (
              recentContacts.map((c) => (
                <div key={c._id} className="flex items-center gap-3 p-3 bg-dark-800 rounded-xl">
                  <div className="w-10 h-10 rounded-full bg-primary-700/30 flex items-center justify-center">
                    <FiPhone className="text-primary-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">{c.location}</p>
                    <p className="text-gray-500 text-xs">{c.phone}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
