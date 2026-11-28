import axios from 'axios';

export const API_URL = import.meta.env.VITE_API || 'http://localhost:5000/api';
const KEY = 'wl_token';

// "Remember me" keeps the JWT in localStorage, otherwise only for this browser session
export const tokenStore = {
  get: () => localStorage.getItem(KEY) || sessionStorage.getItem(KEY),
  set: (token, remember = true) => { tokenStore.clear(); (remember ? localStorage : sessionStorage).setItem(KEY, token); },
  clear: () => { localStorage.removeItem(KEY); sessionStorage.removeItem(KEY); },
};

const api = axios.create({ baseURL: API_URL });
api.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && !error.config.url.includes('/auth/login')) {
      tokenStore.clear();
      window.dispatchEvent(new Event('wl-unauthorized'));
    }
    return Promise.reject(error);
  },
);
export const errMsg = (e) => e?.response?.data?.message || 'Could not reach the server. Check your connection.';
export default api;
