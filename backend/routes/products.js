const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Получить все товары с фильтрацией
router.get('/', productController.getAllProducts);

// Поиск товаров
router.get('/search', productController.searchProducts);

// Получить топ товаров
router.get('/top', productController.getTopProducts);

// Получить рекомендуемые товары
router.get('/featured', productController.getFeaturedProducts);

// Получить категории
router.get('/categories', productController.getCategories);

// Получить товары по категории
router.get('/category/:category', productController.getProductsByCategory);

// Получить товар по ID
router.get('/:id', productController.getProductById);

module.exports = router;
