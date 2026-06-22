import api from './api';

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  changePassword: (data) => api.post('/auth/change-password', data),
  me: () => api.get('/auth/me'),
};

export const adminApi = {
  stats: () => api.get('/admin/stats'),
  users: (params) => api.get('/admin/users', { params }),
  user: (id) => api.get(`/admin/users/${id}`),
  createUser: (data) => api.post('/admin/users', data),
  storeOwners: () => api.get('/admin/store-owners'),
  stores: (params) => api.get('/admin/stores', { params }),
  createStore: (data) => api.post('/admin/stores', data),
};

export const storeApi = {
  list: (params) => api.get('/stores', { params }),
  get: (id) => api.get(`/stores/${id}`),
  ownerDashboard: () => api.get('/stores/owner/dashboard'),
};

export const ratingApi = {
  submit: (storeId, ratingValue) =>
    api.post(`/ratings/${storeId}`, { ratingValue }),
};

export const userApi = {
  profile: () => api.get('/users/profile'),
};
