const db = require('../models/database');

// Создать заказ
exports.createOrder = (req, res) => {
  try {
    const { userId, items, totalPrice, userInfo } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ success: false, message: 'No items in order' });
    }

    const order = {
      userId,
      items,
      totalPrice,
      userInfo: {
        name: userInfo.name,
        email: userInfo.email,
        phone: userInfo.phone,
        address: userInfo.address,
        city: userInfo.city
      },
      paymentMethod: req.body.paymentMethod || 'cash',
      deliveryMethod: req.body.deliveryMethod || 'courier',
      status: 'pending'
    };

    const newOrder = db.addOrder(order);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: newOrder
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить заказы пользователя
exports.getUserOrders = (req, res) => {
  try {
    const { userId } = req.params;
    const orders = db.getUserOrders(userId);

    res.json({
      success: true,
      data: orders
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить заказ по ID
exports.getOrderById = (req, res) => {
  try {
    const { orderId } = req.params;
    const db_data = db.readDB();
    const order = db_data.orders.find(o => o.id === orderId);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Получить детали товаров в заказе
    order.itemsDetails = order.items.map(item => {
      const product = db.getProductById(item.id);
      return {
        ...item,
        product: product
      };
    });

    res.json({
      success: true,
      data: order
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Обновить статус заказа
exports.updateOrderStatus = (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const updatedOrder = db.updateOrderStatus(orderId, status);

    if (!updatedOrder) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({
      success: true,
      message: 'Order status updated',
      data: updatedOrder
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Получить статистику заказов
exports.getOrderStats = (req, res) => {
  try {
    const db_data = db.readDB();
    const orders = db_data.orders;

    const stats = {
      total: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      confirmed: orders.filter(o => o.status === 'confirmed').length,
      shipped: orders.filter(o => o.status === 'shipped').length,
      delivered: orders.filter(o => o.status === 'delivered').length,
      cancelled: orders.filter(o => o.status === 'cancelled').length,
      totalRevenue: orders
        .filter(o => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.totalPrice, 0)
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Отслеживание заказа
exports.trackOrder = (req, res) => {
  try {
    const { trackingId } = req.params;
    const db_data = db.readDB();
    const order = db_data.orders.find(o => o.id === trackingId);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const statusTimeline = [
      { status: 'pending', label: 'Заказ принят', completed: order.status !== 'pending' || true },
      { status: 'confirmed', label: 'Подтвержден', completed: ['confirmed', 'shipped', 'delivered'].includes(order.status) },
      { status: 'shipped', label: 'Отправлен', completed: ['shipped', 'delivered'].includes(order.status) },
      { status: 'delivered', label: 'Доставлен', completed: order.status === 'delivered' }
    ];

    res.json({
      success: true,
      data: {
        orderId: order.id,
        currentStatus: order.status,
        timeline: statusTimeline,
        expectedDelivery: new Date(new Date(order.createdAt).getTime() + 3 * 24 * 60 * 60 * 1000),
        userInfo: order.userInfo
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
