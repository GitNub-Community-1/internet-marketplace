const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/reviewController');

// Получить отзывы товара
router.get('/product/:productId', reviewController.getProductReviews);

// Получить лучшие отзывы товара
router.get('/product/:productId/top', reviewController.getTopReviews);

// Добавить отзыв
router.post('/', reviewController.addReview);

// Отметить как полезный
router.post('/:reviewId/helpful', reviewController.markHelpful);

// Отметить как бесполезный
router.post('/:reviewId/unhelpful', reviewController.markUnhelpful);

module.exports = router;
