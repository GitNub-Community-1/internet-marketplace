const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, 'db.json');

// Чтение БД
function readDB() {
  try {
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return { products: [], users: [], orders: [], reviews: [], carts: {} };
  }
}

// Запись в БД
function writeDB(data) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (error) {
    console.error('Error writing to database:', error);
    return false;
  }
}

// Получить все товары
function getAllProducts() {
  const db = readDB();
  return db.products;
}

// Получить товар по ID
function getProductById(id) {
  const db = readDB();
  return db.products.find(p => p.id === parseInt(id));
}

// Поиск товаров
function searchProducts(query) {
  const db = readDB();
  const lowerQuery = query.toLowerCase();
  return db.products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

// Фильтрация товаров
function filterProducts(filters) {
  let products = getAllProducts();

  if (filters.category && filters.category !== 'all') {
    products = products.filter(p => p.category === filters.category);
  }

  if (filters.minPrice !== undefined) {
    products = products.filter(p => p.price >= filters.minPrice);
  }

  if (filters.maxPrice !== undefined) {
    products = products.filter(p => p.price <= filters.maxPrice);
  }

  if (filters.rating !== undefined) {
    products = products.filter(p => p.rating >= filters.rating);
  }

  if (filters.inStock === true) {
    products = products.filter(p => p.stock > 0);
  }

  return products;
}

// Сортировка товаров
function sortProducts(products, sortBy) {
  const sorted = [...products];
  
  switch(sortBy) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price);
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating);
    case 'newest':
      return sorted.reverse();
    case 'name':
    default:
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
  }
}

// Получить отзывы товара
function getProductReviews(productId) {
  const db = readDB();
  return db.reviews.filter(r => r.productId === parseInt(productId));
}

// Добавить отзыв
function addReview(review) {
  const db = readDB();
  const newReview = {
    id: Date.now(),
    ...review,
    createdAt: new Date().toISOString()
  };
  db.reviews.push(newReview);
  writeDB(db);
  return newReview;
}

// Получить пользователя по ID
function getUserById(userId) {
  const db = readDB();
  return db.users.find(u => u.id === userId);
}

// Добавить заказ
function addOrder(order) {
  const db = readDB();
  const newOrder = {
    id: `ORD-${Date.now()}`,
    ...order,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };
  db.orders.push(newOrder);
  writeDB(db);
  return newOrder;
}

// Получить заказы пользователя
function getUserOrders(userId) {
  const db = readDB();
  return db.orders.filter(o => o.userId === userId);
}

// Обновить статус заказа
function updateOrderStatus(orderId, status) {
  const db = readDB();
  const order = db.orders.find(o => o.id === orderId);
  if (order) {
    order.status = status;
    order.updatedAt = new Date().toISOString();
    writeDB(db);
    return order;
  }
  return null;
}

module.exports = {
  readDB,
  writeDB,
  getAllProducts,
  getProductById,
  searchProducts,
  filterProducts,
  sortProducts,
  getProductReviews,
  addReview,
  getUserById,
  addOrder,
  getUserOrders,
  updateOrderStatus
};
