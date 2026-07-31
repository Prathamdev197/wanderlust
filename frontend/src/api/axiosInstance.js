import axios from 'axios';

// Create central Axios instance with Base URL
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
});

// Axios Request Interceptor: Automatically attach JWT Token to Headers
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('wanderlust_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Axios Response Interceptor: Auto-logout on 401 Unauthorized (Expired or Invalid Token)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear invalid token from localStorage
      localStorage.removeItem('wanderlust_token');
    }
    return Promise.reject(error);
  }
);

export default API;
