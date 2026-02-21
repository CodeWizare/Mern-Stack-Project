import axios from 'axios';

// MongoDB API - connects to localhost:27017/MensAvenue
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const mongoAPI = {
  // Auth endpoints
  auth: {
    signup: (email: string, password: string) => api.post('/auth/signup', { email, password }),
    signin: (email: string, password: string) => api.post('/auth/signin', { email, password }),
    getUser: () => api.get('/auth/user'),
    logout: () => {
      localStorage.removeItem('authToken');
      return Promise.resolve();
    },
  },

  // Products endpoints
  products: {
    list: () => api.get('/products'),
    getAll: () => api.get('/products'),
    getOne: (id: string) => api.get(`/products/${id}`),
    create: (data: any) => api.post('/products', data),
    update: (id: string, data: any) => api.put(`/products/${id}`, data),
    delete: (id: string) => api.delete(`/products/${id}`),
  },

  // Customers endpoints
  customers: {
    list: () => api.get('/customers'),
    getAll: () => api.get('/customers'),
    getOne: (id: string) => api.get(`/customers/${id}`),
    create: (data: any) => api.post('/customers', data),
    update: (id: string, data: any) => api.put(`/customers/${id}`, data),
    delete: (id: string) => api.delete(`/customers/${id}`),
  },

  // Sales endpoints
  sales: {
    list: () => api.get('/sales'),
    getAll: () => api.get('/sales'),
    getOne: (id: string) => api.get(`/sales/${id}`),
    create: (data: any) => api.post('/sales', data),
    update: (id: string, data: any) => api.put(`/sales/${id}`, data),
    delete: (id: string) => api.delete(`/sales/${id}`),
  },
};
