import axios from 'axios';

const rawApiUrl = import.meta.env.VITE_API_URL?.trim();
const backendOrigin = rawApiUrl
  ? rawApiUrl.replace(/\/+$/, '').replace(/\/api$/, '')
  : '';

export const getAssetUrl = (path) => {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return backendOrigin ? `${backendOrigin}${path.startsWith('/') ? '' : '/'}${path}` : path;
};

const api = axios.create({
  baseURL: backendOrigin ? `${backendOrigin}/api` : '/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor to attach JWT token to headers automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('civicpulse_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor for global response errors (e.g. 401 unauthenticated)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token on 401 token invalidation if not on public routes
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/register')) {
        localStorage.removeItem('civicpulse_token');
        localStorage.removeItem('civicpulse_user');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
