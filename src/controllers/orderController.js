const { Order, OrderItem, CartItem, Product, sequelize } = require('../models');

exports.checkout = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    // 1. Get Cart Items
    const cartItems = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [{ model: Product, as: 'product' }],
      transaction: t,
    });

    if (cartItems.length === 0) {
      await t.rollback();
      return res.status(400).json({ message: 'Tu carro está vacío' });
    }

    // 2. Calculate Total & Verify Stock
    let totalAmount = 0;
    for (const item of cartItems) {
      if (item.product.stock < item.quantity) {
        await t.rollback();
        return res.status(400).json({
          message: `Stock insuficiente para el producto: ${item.product.name}`,
        });
      }
      totalAmount += Number(item.product.price) * item.quantity;
    }

    // 3. Create Order
    const order = await Order.create({
      userId: req.user.id,
      totalAmount,
      status: 'paid', // Simulating successful payment
      paymentMethod: 'mock',
    }, { transaction: t });

    // 4. Create Order Items & Update Stock
    for (const item of cartItems) {
      await OrderItem.create({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.product.price,
      }, { transaction: t });

      // Update product stock
      await item.product.decrement('stock', { by: item.quantity, transaction: t });
    }

    // 5. Clear Cart
    await CartItem.destroy({
      where: { userId: req.user.id },
      transaction: t,
    });

    await t.commit();
    
    // Fetch full order to return
    const fullOrder = await Order.findByPk(order.id, {
      include: [{ model: OrderItem, as: 'items', include: ['product'] }]
    });

    res.status(201).json({ message: 'Pedido registrado con éxito', order: fullOrder });

  } catch (error) {
    await t.rollback();
    next(error);
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.findAll({
      where: { userId: req.user.id },
      include: [{ model: OrderItem, as: 'items', include: ['product'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

exports.getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id, {
      include: [{ model: OrderItem, as: 'items', include: ['product'] }],
    });

    if (!order) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }

    // Ensure user owns the order or is admin
    if (order.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Acceso denegado' });
    }

    res.json(order);
  } catch (error) {
    next(error);
  }
};

// Admin endpoints
exports.getAllOrders = async (_req, res, next) => {
  try {
    const orders = await Order.findAll({
      include: [
        { association: 'user', attributes: ['id', 'name', 'email', 'role'] },
        { association: 'items', include: ['product'] },
      ],
      order: [['createdAt', 'DESC']],
    });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const allowed = ['pending', 'paid', 'failed', 'cancelled'];
    if (!allowed.includes(status)) {
      return res.status(400).json({ message: 'Estado inválido' });
    }
    
    const order = await Order.findByPk(id);
    if (!order) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }

    order.status = status;
    await order.save();
    res.json(order);
  } catch (error) {
    next(error);
  }
};
