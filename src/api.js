// src/api.js (cleaned up)
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const csrfCookie = document.cookie
    .split('; ')
    .find(c => c.startsWith('XSRF-TOKEN='))
    ?.split('=')[1];
  
  if (csrfCookie) {
    // Decode URL-encoded token (Laravel encodes it)
     config.headers['X-XSRF-TOKEN'] = decodeURIComponent(csrfCookie);
  }  
  return config;
});

export default api;