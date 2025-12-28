const db = require('../models/database');

// Получить отзывы товара
exports.getProductReviews = (req, res) => {
  try {
    const { productId } = req.params;
    const reviews = db.getProductReviews(productId);

    const stats = {
      total: reviews.length,
      average: reviews.length > 0
        ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
        : 0,
      distribution: {
        5: reviews.filter(r => r.rating === 5).length,
        4: reviews.filter(r => r.rating === 4).length,
        3: reviews.filter(r => r.rating === 3).length,
        2: reviews.filter(r => r.rating === 2).length,
        1: reviews.filter(r => r.rating === 1).length
      }
    };

    res.json({
      success: true,
      data: reviews,
      stats: stats
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Добавить отзыв
exports.addReview = (req, res) => {
  try {
    const { productId, userId, rating, title, comment, author } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
    }

    const review = {
      productId: parseInt(productId),
      userId,
      rating,
      title,
      comment,
      author: author || 'Anonymous',
      helpful: 0,
      unhelpful: 0
    };

    const newReview = db.addReview(review);

    res.status(201).json({
      success: true,
      message: 'Review added successfully',
      data: newReview
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить лучшие отзывы
exports.getTopReviews = (req, res) => {
  try {
    const { productId } = req.params;
    const limit = parseInt(req.query.limit) || 5;

    const reviews = db.getProductReviews(productId)
      .sort((a, b) => (b.helpful - b.unhelpful) - (a.helpful - a.unhelpful))
      .slice(0, limit);

    res.json({
      success: true,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Отметить как полезный
exports.markHelpful = (req, res) => {
  try {
    const { reviewId } = req.params;
    const db_data = db.readDB();

    const review = db_data.reviews.find(r => r.id === parseInt(reviewId));
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    review.helpful = (review.helpful || 0) + 1;
    db.writeDB(db_data);

    res.json({
      success: true,
      message: 'Marked as helpful',
      data: review
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Отметить как бесполезный
exports.markUnhelpful = (req, res) => {
  try {
    const { reviewId } = req.params;
    const db_data = db.readDB();

    const review = db_data.reviews.find(r => r.id === parseInt(reviewId));
    if (!review) {
      return res.status(404).json({ success: false, message: 'Review not found' });
    }

    review.unhelpful = (review.unhelpful || 0) + 1;
    db.writeDB(db_data);

    res.json({
      success: true,
      message: 'Marked as unhelpful',
      data: review
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
