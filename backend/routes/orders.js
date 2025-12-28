const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Создать заказ
router.post('/', orderController.createOrder);

// Получить заказы пользователя
router.get('/user/:userId', orderController.getUserOrders);

// Получить заказ по ID
router.get('/details/:orderId', orderController.getOrderById);

// Обновить статус заказа
router.patch('/:orderId/status', orderController.updateOrderStatus);

// Получить статистику
router.get('/stats', orderController.getOrderStats);

// Отслеживание заказа
router.get('/track/:trackingId', orderController.trackOrder);

module.exports = router;
