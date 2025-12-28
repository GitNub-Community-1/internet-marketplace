const express = require('express');
const router = express.Router();
const db = require('../models/database');

// Поиск товаров
router.get('/', (req, res) => {
  try {
    const { q, category, sort, minPrice, maxPrice } = req.query;

    let results = db.getAllProducts();

    // Текстовый поиск
    if (q) {
      const lowerQuery = q.toLowerCase();
      results = results.filter(p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery) ||
        p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
      );
    }

    // Фильтр по категории
    if (category && category !== 'all') {
      results = results.filter(p => p.category === category);
    }

    // Фильтр по цене
    if (minPrice) {
      results = results.filter(p => p.price >= parseInt(minPrice));
    }
    if (maxPrice) {
      results = results.filter(p => p.price <= parseInt(maxPrice));
    }

    // Сортировка
    if (sort) {
      results = db.sortProducts(results, sort);
    }

    res.json({
      success: true,
      data: results,
      count: results.length
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Поиск с автодополнением
router.get('/autocomplete', (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.length < 2) {
      return res.json({ success: true, data: [] });
    }

    const results = db.searchProducts(q);
    const suggestions = results.map(p => ({
      name: p.name,
      category: p.category,
      productId: p.id
    })).slice(0, 10);

    res.json({
      success: true,
      data: suggestions
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
