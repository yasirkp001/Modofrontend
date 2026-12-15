import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Prefix relative image paths with backend URL
// For frontend use: images are in the frontend's own public/ folder,
// so relative paths like /Untitled-Design-1-.png resolve correctly on its own origin.
export const getImageUrl = (path) => {
  if (!path) return '/Untitled-Design-1-.png';
  if (path.startsWith('http')) return path;
  // Keep as relative path — Vite serves them from public/ at the same origin
  return path.startsWith('/uploads/') ? BASE_URL + path : path;
};

// Products
// Share only concurrent requests. Later visits and retries fetch fresh data.
let pendingProducts;
export const getProducts = () => {
  if (!pendingProducts) {
    pendingProducts = api.get('/api/products').finally(() => {
      pendingProducts = undefined;
    });
  }
  return pendingProducts;
};
export const getProductById = (id) => api.get(`/api/products/${id}`);

// Collections
export const getCollections = () => api.get('/api/collections');

// Reviews
export const getReviews = () => api.get('/api/reviews');
export const getReviewsByProduct = (productId) => api.get(`/api/reviews/product/${productId}`);
export const createReview = (data) => api.post('/api/reviews', data);

// Contact
export const submitContact = (data) => api.post('/api/contacts', data);

// Orders
export const createOrder = (data) => api.post('/api/orders', data);

export default api;
