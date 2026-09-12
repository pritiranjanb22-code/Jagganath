const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');
const { validate, orderSchemas } = require('../middleware/validation.middleware');

// Get all orders (users see their own orders, admin sees all orders)
router.get('/', authenticateToken, orderController.getAllOrders);

// Get order by ID (user can see their own orders, admin can see all orders)
router.get('/:id', authenticateToken, orderController.getOrderById);

// Create order (authenticated users only)
router.post('/', authenticateToken, validate(orderSchemas.create), orderController.createOrder);

// Update order (admin only)
router.put('/:id', authenticateToken, authorizeRole(['admin']), validate(orderSchemas.update), orderController.updateOrder);

// Delete order (user can delete their own orders, admin can delete any order)
router.delete('/:id', authenticateToken, orderController.deleteOrder);

module.exports = router;