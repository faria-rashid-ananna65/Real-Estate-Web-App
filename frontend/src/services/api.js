import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  logout: () => API.post('/auth/logout'),
  getProfile: () => API.get('/auth/profile'),
};

export const propertyAPI = {
  getAll: (params) => API.get('/properties', { params }),
  getOne: (id) => API.get(`/properties/${id}`),
  create: (data) => API.post('/properties', data),
  update: (id, data) => API.put(`/properties/${id}`, data),
  delete: (id) => API.delete(`/properties/${id}`),
};

export const contactAPI = {
  getAll: () => API.get('/contacts'),
  create: (data) => API.post('/contacts', data),
  update: (id, data) => API.put(`/contacts/${id}`, data),
  delete: (id) => API.delete(`/contacts/${id}`),
};

export const messageAPI = {
  getAdmin: () => API.get('/messages/admin'),
  getConversations: () => API.get('/messages/conversations'),
  getConversation: (userId) => API.get(`/messages/conversation/${userId}`),
  getMessages: (conversationId) => API.get(`/messages/${conversationId}`),
  sendMessage: (data) => API.post('/messages', data),
  getUnread: (conversationId) => API.get(`/messages/unread/${conversationId}`),
};

export const uploadAPI = {
  upload: (formData) =>
    API.post('/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

export default API;
