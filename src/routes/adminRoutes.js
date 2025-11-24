const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const userController = require('../controllers/userController');
const { authenticateToken, isAdmin } = require('../middlewares/authMiddleware');

// All admin routes protected
router.use(authenticateToken, isAdmin);

// Orders admin
router.get('/orders', orderController.getAllOrders);
router.patch('/orders/:id/status', orderController.updateOrderStatus);

// Users admin
router.get('/users', userController.getUsers);
router.patch('/users/:id/role', userController.updateUserRole);

module.exports = router;
