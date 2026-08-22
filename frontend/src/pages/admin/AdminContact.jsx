import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import { contactAPI } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import toast from 'react-hot-toast';

const AdminContact = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState(null);
  const [formData, setFormData] = useState({
    location: '',
    phone: '',
    email: '',
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
  });

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const { data } = await contactAPI.getAll();
      setContacts(data);
    } catch {
      toast.error('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData({
      location: '',
      phone: '',
      email: '',
      facebook: '',
      twitter: '',
      instagram: '',
      linkedin: '',
    });
    setEditingContact(null);
    setShowForm(false);
  };

  const handleEdit = (contact) => {
    setFormData({
      location: contact.location,
      phone: contact.phone,
      email: contact.email,
      facebook: contact.socialLinks?.facebook || '',
      twitter: contact.socialLinks?.twitter || '',
      instagram: contact.socialLinks?.instagram || '',
      linkedin: contact.socialLinks?.linkedin || '',
    });
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        location: formData.location,
        phone: formData.phone,
        email: formData.email,
        socialLinks: {
          facebook: formData.facebook,
          twitter: formData.twitter,
          instagram: formData.instagram,
          linkedin: formData.linkedin,
        },
      };

      if (editingContact) {
        await contactAPI.update(editingContact._id, payload);
        toast.success('Contact updated successfully');
      } else {
        await contactAPI.create(payload);
        toast.success('Contact created successfully');
      }
      resetForm();
      fetchContacts();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this contact?')) return;
    try {
      await contactAPI.delete(id);
      toast.success('Contact deleted successfully');
      fetchContacts();
    } catch {
      toast.error('Failed to delete contact');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold">
            Manage <span className="gradient-text">Contacts</span>
          </h1>
          <p className="text-gray-400 mt-1">{contacts.length} total contacts</p>
        </motion.div>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white font-medium hover:from-primary-500 hover:to-primary-600 transition-all"
        >
          <FiPlus size={18} />
          Add Contact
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
              className="bg-dark-900 border border-primary-900/20 rounded-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">
                  {editingContact ? 'Edit Contact' : 'Add New Contact'}
                </h2>
                <button onClick={resetForm} className="text-gray-400 hover:text-white">
                  <FiX size={24} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Location *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-600"
                    placeholder="Office location"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone *
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-600"
                    placeholder="Phone number"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-600"
                    placeholder="Email address"
                  />
                </div>
                <div className="pt-2">
                  <p className="text-sm font-medium text-gray-400 mb-3">Social Links (Optional)</p>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="url"
                      name="facebook"
                      value={formData.facebook}
                      onChange={handleChange}
                      className="bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary-600"
                      placeholder="Facebook URL"
                    />
                    <input
                      type="url"
                      name="twitter"
                      value={formData.twitter}
                      onChange={handleChange}
                      className="bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary-600"
                      placeholder="Twitter URL"
                    />
                    <input
                      type="url"
                      name="instagram"
                      value={formData.instagram}
                      onChange={handleChange}
                      className="bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary-600"
                      placeholder="Instagram URL"
                    />
                    <input
                      type="url"
                      name="linkedin"
                      value={formData.linkedin}
                      onChange={handleChange}
                      className="bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-2.5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-primary-600"
                      placeholder="LinkedIn URL"
                    />
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-primary-600 to-primary-700 text-white font-medium hover:from-primary-500 hover:to-primary-600 transition-all"
                  >
                    {editingContact ? 'Update Contact' : 'Create Contact'}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-3 bg-dark-800 text-gray-400 rounded-xl font-medium hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contacts List */}
      {loading ? (
        <LoadingSpinner text="Loading contacts..." />
      ) : contacts.length === 0 ? (
        <EmptyState message="No contacts found. Create your first contact entry." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {contacts.map((contact) => (
            <motion.div
              key={contact._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-dark-900 border border-primary-900/20 rounded-2xl p-5 group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-700/30 flex items-center justify-center">
                    <FiMapPin className="text-primary-400" />
                  </div>
                  <div>
                    <p className="text-white font-medium">{contact.location}</p>
                  </div>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEdit(contact)}
                    className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    onClick={() => handleDelete(contact._id)}
                    className="w-8 h-8 rounded-lg bg-dark-800 flex items-center justify-center text-red-400 hover:bg-red-600 hover:text-white transition-colors"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
              <div className="space-y-2 text-sm text-gray-400">
                <p className="flex items-center gap-2">
                  <FiPhone size={14} className="text-gray-500" />
                  {contact.phone}
                </p>
                <p className="flex items-center gap-2">
                  <FiMail size={14} className="text-gray-500" />
                  {contact.email}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminContact;
