const db = require('../models/database');

// Получить все товары с фильтрацией и сортировкой
exports.getAllProducts = (req, res) => {
  try {
    let products = db.getAllProducts();

    // Фильтрация
    const filters = {
      category: req.query.category,
      minPrice: req.query.minPrice ? parseInt(req.query.minPrice) : undefined,
      maxPrice: req.query.maxPrice ? parseInt(req.query.maxPrice) : undefined,
      rating: req.query.rating ? parseFloat(req.query.rating) : undefined,
      inStock: req.query.inStock === 'true'
    };

    products = db.filterProducts(products, filters);

    // Поиск
    if (req.query.search) {
      products = products.filter(p =>
        p.name.toLowerCase().includes(req.query.search.toLowerCase()) ||
        p.description.toLowerCase().includes(req.query.search.toLowerCase())
      );
    }

    // Сортировка
    if (req.query.sort) {
      products = db.sortProducts(products, req.query.sort);
    }

    // Пагинация
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedProducts = products.slice(startIndex, endIndex);

    res.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        total: products.length,
        page,
        limit,
        pages: Math.ceil(products.length / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить товар по ID
exports.getProductById = (req, res) => {
  try {
    const product = db.getProductById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    // Получить отзывы
    const reviews = db.getProductReviews(product.id);
    product.reviews = reviews;

    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Поиск товаров
exports.searchProducts = (req, res) => {
  try {
    const query = req.query.q || '';
    if (!query) {
      return res.json({ success: true, data: [] });
    }

    const results = db.searchProducts(query);

    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить категории
exports.getCategories = (req, res) => {
  try {
    const products = db.getAllProducts();
    const categories = [...new Set(products.map(p => p.category))];

    res.json({
      success: true,
      data: categories
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить топ товаров
exports.getTopProducts = (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6;
    const products = db.getAllProducts()
      .sort((a, b) => b.rating - a.rating)
      .slice(0, limit);

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить рекомендуемые товары
exports.getFeaturedProducts = (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 6;
    const products = db.getAllProducts()
      .filter(p => p.discount > 0)
      .sort((a, b) => b.discount - a.discount)
      .slice(0, limit);

    res.json({
      success: true,
      data: products
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить товары по категории
exports.getProductsByCategory = (req, res) => {
  try {
    const { category } = req.params;
    const products = db.getAllProducts().filter(p => p.category === category);

    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const startIndex = (page - 1) * limit;
    const paginatedProducts = products.slice(startIndex, startIndex + limit);

    res.json({
      success: true,
      data: paginatedProducts,
      pagination: {
        total: products.length,
        page,
        limit,
        pages: Math.ceil(products.length / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
