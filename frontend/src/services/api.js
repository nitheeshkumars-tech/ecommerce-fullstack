import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Auto add token
API.interceptors.request.use((req) => {
  const user = localStorage.getItem('user');
  if (user) {
    req.headers.Authorization = `Bearer ${JSON.parse(user).token}`;
  }
  return req;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);
export const getProfile = () => API.get('/auth/profile');

// Products
export const getProducts = (keyword = '', category = '') =>
  API.get(`/products?keyword=${keyword}&category=${category}`);
export const getProductById = (id) => API.get(`/products/${id}`);

// Cart
export const getCart = () => API.get('/cart');
export const addToCart = (productId, quantity) =>
  API.post('/cart', { productId, quantity });
export const updateCartItem = (productId, quantity) =>
  API.put(`/cart/${productId}`, { quantity });
export const removeFromCart = (productId) =>
  API.delete(`/cart/${productId}`);
export const clearCart = () => API.delete('/cart');

// Orders
export const createOrder = (data) => API.post('/orders', data);
export const getMyOrders = () => API.get('/orders/myorders');
export const getOrderById = (id) => API.get(`/orders/${id}`);

// Admin
export const getAdminStats = () => API.get('/admin/stats');
export const getAllUsers = () => API.get('/admin/users');
export const getAllOrdersAdmin = () => API.get('/admin/orders');
export const updateUserRole = (id, role) =>
  API.put(`/admin/users/${id}`, { role });
export const deleteUser = (id) => API.delete(`/admin/users/${id}`);