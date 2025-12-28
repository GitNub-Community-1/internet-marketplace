const express = require('express');
const router = express.Router();
const db = require('../models/database');

// Регистрация
router.post('/register', (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'All fields required' });
    }

    const dbData = db.readDB();
    if (dbData.users.find(u => u.email === email)) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password: password, // В реальном приложении нужно хешировать!
      createdAt: new Date().toISOString(),
      orders: [],
      favorites: []
    };

    dbData.users.push(newUser);
    db.writeDB(dbData);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: { id: newUser.id, name: newUser.name, email: newUser.email }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Вход
router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password required' });
    }

    const dbData = db.readDB();
    const user = dbData.users.find(u => u.email === email && u.password === password);

    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    res.json({
      success: true,
      message: 'Login successful',
      data: { 
        id: user.id, 
        name: user.name, 
        email: user.email,
        token: 'dummy-token-' + user.id
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Получить профиль пользователя
router.get('/:userId', (req, res) => {
  try {
    const dbData = db.readDB();
    const user = dbData.users.find(u => u.id === req.params.userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        ordersCount: (user.orders || []).length,
        favoritesCount: (user.favorites || []).length
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Обновить профиль
router.patch('/:userId', (req, res) => {
  try {
    const { name, email } = req.body;
    const dbData = db.readDB();
    const user = dbData.users.find(u => u.id === req.params.userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    db.writeDB(dbData);

    res.json({
      success: true,
      message: 'Profile updated',
      data: user
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
