const API_BASE_URL = 'http://localhost:3001/api';

// Fallback to local data when backend is not available
import { products as localProducts } from '../data/products';

// Товары
export const productAPI = {
  getAllProducts: async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await fetch(`${API_BASE_URL}/products?${queryString}`);
      if (!response.ok) throw new Error('Network response not ok');
      return await response.json();
    } catch (err) {
      // Return local products in the same wrapper structure the frontend expects
      const filtered = localProducts.filter(p => {
        if (params.category && params.category !== 'all' && p.category !== params.category) return false;
        if (params.minPrice !== undefined && p.price < params.minPrice) return false;
        if (params.maxPrice !== undefined && p.price > params.maxPrice) return false;
        return true;
      });
      return { success: true, data: filtered, pagination: { total: filtered.length, page: 1, limit: filtered.length, pages: 1 } };
    }
  },

  getProductById: async (id) => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/${id}`);
      if (!response.ok) throw new Error('Network response not ok');
      const json = await response.json();
      // backend returns { success: true, data: product }
      if (json && json.success && json.data) return json.data;
      return json;
    } catch (err) {
      // Fallback to local product object
      const prod = localProducts.find(p => p.id === parseInt(id));
      return prod || null;
    }
  },

  searchProducts: async (query) => {
    const response = await fetch(`${API_BASE_URL}/products/search?q=${encodeURIComponent(query)}`);
    return response.json();
  },

  getTopProducts: async (limit = 6) => {
    const response = await fetch(`${API_BASE_URL}/products/top?limit=${limit}`);
    return response.json();
  },

  getFeaturedProducts: async (limit = 6) => {
    const response = await fetch(`${API_BASE_URL}/products/featured?limit=${limit}`);
    return response.json();
  },

  getCategories: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/products/categories`);
      if (!response.ok) throw new Error('Network response not ok');
      return await response.json();
    } catch (err) {
      const categories = [...new Set(localProducts.map(p => p.category))];
      return { success: true, data: categories };
    }
  }
};

// Заказы
export const orderAPI = {
  createOrder: async (orderData) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    return response.json();
  },

  getUserOrders: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/orders/user/${userId}`);
    return response.json();
  },

  getOrderById: async (orderId) => {
    const response = await fetch(`${API_BASE_URL}/orders/details/${orderId}`);
    return response.json();
  },

  trackOrder: async (trackingId) => {
    const response = await fetch(`${API_BASE_URL}/orders/track/${trackingId}`);
    return response.json();
  },

  updateOrderStatus: async (orderId, status) => {
    const response = await fetch(`${API_BASE_URL}/orders/${orderId}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return response.json();
  }
};

// Отзывы
export const reviewAPI = {
  getProductReviews: async (productId) => {
    const response = await fetch(`${API_BASE_URL}/reviews/product/${productId}`);
    return response.json();
  },

  addReview: async (reviewData) => {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData)
    });
    return response.json();
  },

  markHelpful: async (reviewId) => {
    const response = await fetch(`${API_BASE_URL}/reviews/${reviewId}/helpful`, {
      method: 'POST'
    });
    return response.json();
  }
};

// Корзина
export const cartAPI = {
  getCart: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}`);
    return response.json();
  },

  addToCart: async (userId, productId, quantity = 1) => {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity })
    });
    return response.json();
  },

  removeFromCart: async (userId, productId) => {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}/remove/${productId}`, {
      method: 'DELETE'
    });
    return response.json();
  },

  updateCartItem: async (userId, productId, quantity) => {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}/update/${productId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity })
    });
    return response.json();
  },

  clearCart: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/cart/${userId}/clear`, {
      method: 'DELETE'
    });
    return response.json();
  }
};

// Поиск
export const searchAPI = {
  search: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await fetch(`${API_BASE_URL}/search?${queryString}`);
    return response.json();
  },

  autocomplete: async (query) => {
    const response = await fetch(`${API_BASE_URL}/search/autocomplete?q=${encodeURIComponent(query)}`);
    return response.json();
  }
};

// Пользователи
export const userAPI = {
  register: async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  },

  login: async (email, password) => {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  },

  getProfile: async (userId) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`);
    return response.json();
  },

  updateProfile: async (userId, userData) => {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return response.json();
  }
};
