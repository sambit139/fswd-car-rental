import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Auth ────────────────────────────────────────────────────────────────────
export const loginUser    = (data) => API.post('/auth/login', data);
export const registerUser = (data) => API.post('/auth/register', data);

// ─── Cars ────────────────────────────────────────────────────────────────────
export const getCars      = (params) => API.get('/cars', { params });
export const getCarById   = (id)     => API.get(`/cars/${id}`);
export const createCar    = (data)   => API.post('/cars', data);
export const updateCar    = (id, data) => API.put(`/cars/${id}`, data);
export const deleteCar    = (id)     => API.delete(`/cars/${id}`);

// ─── Bookings ────────────────────────────────────────────────────────────────
export const createBooking   = (data) => API.post('/bookings', data);
export const getUserBookings = ()     => API.get('/bookings/my');
export const getAllBookings   = ()    => API.get('/bookings');
export const cancelBooking   = (id)  => API.put(`/bookings/${id}/cancel`);

export default API;
