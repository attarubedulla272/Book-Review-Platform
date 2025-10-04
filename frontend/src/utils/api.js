import axios from 'axios';

// Set base URL for API calls
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  signup: (name, email, password) => api.post('/api/auth/signup', { name, email, password }),
  getMe: () => api.get('/api/auth/me'),
};

// Books API
export const booksAPI = {
  getBooks: (params = {}) => api.get('/api/books', { params }),
  getBookById: (id) => api.get(`/api/books/${id}`),
  createBook: (bookData) => api.post('/api/books', bookData),
  updateBook: (id, bookData) => api.put(`/api/books/${id}`, bookData),
  deleteBook: (id) => api.delete(`/api/books/${id}`),
};

// Reviews API
export const reviewsAPI = {
  getReviews: (bookId) => api.get(`/api/reviews/book/${bookId}`),
  addReview: (bookId, reviewData) => api.post(`/api/reviews/book/${bookId}`, reviewData),
  updateReview: (id, reviewData) => api.put(`/api/reviews/${id}`, reviewData),
  deleteReview: (id) => api.delete(`/api/reviews/${id}`),
  getUserReviews: () => api.get('/api/reviews/user/my-reviews'),
};

export default api;
