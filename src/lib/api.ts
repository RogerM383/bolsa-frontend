import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors (401, 403, 500, etc.)
    if (error.response?.status === 401) {
      // Handle unauthorized
      console.log('Unauthorized access');
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const endpoints = {
  health: '/health',
  user: '/user',
  offers: '/offers',
  offer: (id: string | number) => `/offers/${id}`,
};

// Health check
export const checkHealth = async () => {
  const response = await api.get(endpoints.health);
  return response.data;
};

// Get authenticated user
export const getCurrentUser = async () => {
  const response = await api.get(endpoints.user);
  return response.data;
};

// Get offers list
export const getOffers = async () => {
  const response = await api.get(endpoints.offers);
  return response.data;
};

// Get single offer
export const getOffer = async (id: string | number) => {
  const response = await api.get(endpoints.offer(id));
  return response.data;
};

export default api;
