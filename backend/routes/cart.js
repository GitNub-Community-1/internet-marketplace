const express = require('express');
const router = express.Router();
const db = require('../models/database');

// Получить корзину пользователя
router.get('/:userId', (req, res) => {
  try {
    const dbData = db.readDB();
    const cart = dbData.carts[req.params.userId] || [];
    
    res.json({
      success: true,
      data: cart,
      total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Добавить товар в корзину
router.post('/:userId/add', (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const dbData = db.readDB();
    
    if (!dbData.carts[req.params.userId]) {
      dbData.carts[req.params.userId] = [];
    }

    const product = db.getProductById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const existingItem = dbData.carts[req.params.userId].find(item => item.id === productId);
    
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      dbData.carts[req.params.userId].push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity
      });
    }

    db.writeDB(dbData);

    res.json({
      success: true,
      message: 'Added to cart',
      data: dbData.carts[req.params.userId]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Удалить товар из корзины
router.delete('/:userId/remove/:productId', (req, res) => {
  try {
    const dbData = db.readDB();
    
    if (!dbData.carts[req.params.userId]) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    dbData.carts[req.params.userId] = dbData.carts[req.params.userId]
      .filter(item => item.id !== parseInt(req.params.productId));

    db.writeDB(dbData);

    res.json({
      success: true,
      message: 'Removed from cart',
      data: dbData.carts[req.params.userId]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Обновить количество товара
router.patch('/:userId/update/:productId', (req, res) => {
  try {
    const { quantity } = req.body;
    const dbData = db.readDB();
    
    if (!dbData.carts[req.params.userId]) {
      return res.status(404).json({ success: false, message: 'Cart not found' });
    }

    const item = dbData.carts[req.params.userId].find(item => item.id === parseInt(req.params.productId));
    
    if (item) {
      if (quantity <= 0) {
        dbData.carts[req.params.userId] = dbData.carts[req.params.userId]
          .filter(item => item.id !== parseInt(req.params.productId));
      } else {
        item.quantity = quantity;
      }
    }

    db.writeDB(dbData);

    res.json({
      success: true,
      message: 'Updated',
      data: dbData.carts[req.params.userId]
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Очистить корзину
router.delete('/:userId/clear', (req, res) => {
  try {
    const dbData = db.readDB();
    dbData.carts[req.params.userId] = [];
    db.writeDB(dbData);

    res.json({
      success: true,
      message: 'Cart cleared',
      data: []
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
