const { CartItem, Product } = require('../models');

exports.getCart = async (req, res, next) => {
  try {
    const cartItems = await CartItem.findAll({
      where: { userId: req.user.id },
      include: [{ model: Product, as: 'product' }],
    });
    res.json(cartItems);
  } catch (error) {
    next(error);
  }
};

exports.addToCart = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    // Check if product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: 'Producto no encontrado' });
    }

    // Check if item already in cart
    let cartItem = await CartItem.findOne({
      where: { userId: req.user.id, productId },
    });

    if (cartItem) {
      cartItem.quantity += quantity;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({
        userId: req.user.id,
        productId,
        quantity,
      });
    }

    res.status(201).json(cartItem);
  } catch (error) {
    next(error);
  }
};

exports.updateCartItem = async (req, res, next) => {
  try {
    const { productId } = req.params; // Note: Using productId to identify item in user's cart
    const { quantity } = req.body;

    if (quantity < 1) {
      return res.status(400).json({ message: 'La cantidad mínima es 1' });
    }

    const cartItem = await CartItem.findOne({
      where: { userId: req.user.id, productId },
    });

    if (!cartItem) {
      return res.status(404).json({ message: 'El producto no está en tu carro' });
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    res.json(cartItem);
  } catch (error) {
    next(error);
  }
};

exports.removeCartItem = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const result = await CartItem.destroy({
      where: { userId: req.user.id, productId },
    });

    if (!result) {
      return res.status(404).json({ message: 'El producto no está en tu carro' });
    }

    res.json({ message: 'Producto eliminado del carro' });
  } catch (error) {
    next(error);
  }
};

exports.clearCart = async (req, res, next) => {
  try {
    await CartItem.destroy({
      where: { userId: req.user.id },
    });
    res.json({ message: 'Carro vaciado' });
  } catch (error) {
    next(error);
  }
};
