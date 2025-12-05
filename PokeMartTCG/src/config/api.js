// Configuración de la API
const API_BASE_URL = 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  
  // Products
  PRODUCTS: `${API_BASE_URL}/products`,
  
  // Cart
  CART: (userId) => `${API_BASE_URL}/cart/${userId}`,
  CART_ADD: (userId) => `${API_BASE_URL}/cart/${userId}/add`,
  CART_UPDATE: (userId, productId) => `${API_BASE_URL}/cart/${userId}/update/${productId}`,
  CART_REMOVE: (userId, productId) => `${API_BASE_URL}/cart/${userId}/remove/${productId}`,
  CART_CLEAR: (userId) => `${API_BASE_URL}/cart/${userId}/clear`,
  CART_CHECKOUT: (userId) => `${API_BASE_URL}/cart/${userId}/checkout`,
  
  // Inventory
  INVENTORY: (userId) => `${API_BASE_URL}/inventory/${userId}`
};

export default API_BASE_URL;
