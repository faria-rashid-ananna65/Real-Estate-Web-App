import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import { propertyAPI } from '../../services/api';
import PropertyForm from '../../components/PropertyForm';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import toast from 'react-hot-toast';

const AdminLand = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState(null);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const { data } = await propertyAPI.getAll({ category: 'Land', limit: 100 });
      setProperties(data.properties);
    } catch {
      toast.error('Failed to load lands');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editingProperty) {
        await propertyAPI.update(editingProperty._id, formData);
        toast.success('Land updated successfully');
      } else {
        await propertyAPI.create(formData);
        toast.success('Land created successfully');
      }
      setShowForm(false);
      setEditingProperty(null);
      fetchProperties();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this land?')) return;
    setDeleting(id);
    try {
      await propertyAPI.delete(id);
      toast.success('Land deleted successfully');
      fetchProperties();
    } catch {
      toast.error('Failed to delete land');
    } finally {
      setDeleting(null);
    }
  };

  const handleEdit = (property) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold">
            Manage <span className="gradient-text">Lands</span>
          </h1>
          <p className="text-gray-400 mt-1">{properties.length} total lands</p>
        </motion.div>
        <button
          onClick={() => {
            setEditingProperty(null);
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white font-medium hover:from-primary-500 hover:to-primary-600 transition-all"
        >
          <FiPlus size={18} />
          Add Land
        </button>
      </div>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-dark-900 border border-primary-900/20 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">
                  {editingProperty ? 'Edit Land' : 'Add New Land'}
                </h2>
                <button
                  onClick={() => {
                    setShowForm(false);
                    setEditingProperty(null);
                  }}
                  className="text-gray-400 hover:text-white"
                >
                  <FiX size={24} />
                </button>
              </div>
              <PropertyForm
                property={editingProperty}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setEditingProperty(null);
                }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Properties List */}
      {loading ? (
        <LoadingSpinner text="Loading lands..." />
      ) : properties.length === 0 ? (
        <EmptyState message="No lands found. Create your first land listing." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {properties.map((property) => (
            <motion.div
              key={property._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-dark-900 border border-primary-900/20 rounded-2xl overflow-hidden group"
            >
              <div className="relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEdit(property)}
                    className="w-8 h-8 rounded-lg bg-dark-900/80 flex items-center justify-center text-white hover:bg-primary-600 transition-colors"
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(property._id)}
                    disabled={deleting === property._id}
                    className="w-8 h-8 rounded-lg bg-dark-900/80 flex items-center justify-center text-red-400 hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-white mb-1 truncate">{property.title}</h3>
                <p className="text-gray-500 text-sm truncate">{property.location}</p>
                <p className="text-gray-600 text-xs mt-2">
                  {new Date(property.createdAt).toLocaleDateString()}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminLand;
