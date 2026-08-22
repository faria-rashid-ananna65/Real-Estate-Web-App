import { useState, useEffect } from 'react';
import { FiUpload, FiX, FiLoader } from 'react-icons/fi';
import { uploadAPI } from '../services/api';
import toast from 'react-hot-toast';

const PropertyForm = ({ property, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Land',
    description: '',
    location: '',
    contact: '',
    image: '',
    video: '',
  });
  const [imagePreview, setImagePreview] = useState('');
  const [videoPreview, setVideoPreview] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (property) {
      setFormData({
        title: property.title || '',
        category: property.category || 'Land',
        description: property.description || '',
        location: property.location || '',
        contact: property.contact || '',
        image: property.image || '',
        video: property.video || '',
      });
      setImagePreview(property.image || '');
      setVideoPreview(property.video || '');
    }
  }, [property]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileUpload = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = type === 'video' ? 50 * 1024 * 1024 : 5 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error(`File size too large. Max ${maxSize / 1024 / 1024}MB`);
      return;
    }

    const formDataObj = new FormData();
    formDataObj.append('file', file);

    setUploading(true);
    try {
      const { data } = await uploadAPI.upload(formDataObj);
      if (type === 'image') {
        setFormData((prev) => ({ ...prev, image: data.url }));
        setImagePreview(data.url);
      } else {
        setFormData((prev) => ({ ...prev, video: data.url }));
        setVideoPreview(data.url);
      }
      toast.success(`${type} uploaded successfully`);
    } catch {
      toast.error(`Failed to upload ${type}`);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.image) {
      toast.error('Please upload an image');
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-600"
            placeholder="Property title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Category *
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-600"
          >
            <option value="Land">Land</option>
            <option value="Flat">Flat</option>
            <option value="House">House</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Description *
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          className="w-full bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-600 resize-none"
          placeholder="Property description"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            placeholder="Property location"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Contact *
          </label>
          <input
            type="text"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            required
            className="w-full bg-dark-800 border border-primary-900/30 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-primary-600"
            placeholder="Contact number"
          />
        </div>
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Image *
        </label>
        <div className="flex items-center gap-4">
          <label className="flex-1 flex items-center justify-center gap-2 px-4 py-8 border-2 border-dashed border-primary-900/30 rounded-xl cursor-pointer hover:border-primary-600 transition-colors">
            {uploading ? (
              <FiLoader className="animate-spin text-primary-500" size={24} />
            ) : (
              <>
                <FiUpload className="text-gray-500" size={24} />
                <span className="text-gray-500 text-sm">Upload Image</span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleFileUpload(e, 'image')}
              className="hidden"
            />
          </label>
          {imagePreview && (
            <div className="relative">
              <img
                src={imagePreview}
                alt="Preview"
                className="w-24 h-24 object-cover rounded-xl"
              />
              <button
                type="button"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, image: '' }));
                  setImagePreview('');
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white"
              >
                <FiX size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Video Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Video (Optional)
        </label>
        <div className="flex items-center gap-4">
          <label className="flex-1 flex items-center justify-center gap-2 px-4 py-8 border-2 border-dashed border-primary-900/30 rounded-xl cursor-pointer hover:border-primary-600 transition-colors">
            {uploading ? (
              <FiLoader className="animate-spin text-primary-500" size={24} />
            ) : (
              <>
                <FiUpload className="text-gray-500" size={24} />
                <span className="text-gray-500 text-sm">Upload Video</span>
              </>
            )}
            <input
              type="file"
              accept="video/*"
              onChange={(e) => handleFileUpload(e, 'video')}
              className="hidden"
            />
          </label>
          {videoPreview && (
            <div className="relative">
              <video
                src={videoPreview}
                className="w-32 h-24 object-cover rounded-xl"
              />
              <button
                type="button"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, video: '' }));
                  setVideoPreview('');
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white"
              >
                <FiX size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-xl font-medium hover:from-primary-500 hover:to-primary-600 transition-all"
        >
          {property ? 'Update Property' : 'Create Property'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-dark-800 text-gray-400 rounded-xl font-medium hover:text-white transition-colors"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default PropertyForm;
