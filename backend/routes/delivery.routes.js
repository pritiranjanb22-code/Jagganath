const express = require('express');
const router = express.Router();
const deliveryController = require('../controllers/delivery.controller');
const { validate, deliverySchemas } = require('../middleware/validation.middleware');
const authMiddleware = require('../middleware/auth.middleware');

// Apply authentication middleware to all routes
router.use(authMiddleware.authenticateToken);

// Get all deliveries (admin only)
router.get('/', authMiddleware.authorizeRole(['admin']), deliveryController.getAllDeliveries);

// Get delivery by ID
router.get('/:id', deliveryController.getDeliveryById);

// Create new delivery (admin only)
router.post('/', authMiddleware.authorizeRole(['admin']), validate(deliverySchemas.create), deliveryController.createDelivery);

// Update delivery status
router.put('/:id/status', validate(deliverySchemas.updateStatus), deliveryController.updateDeliveryStatus);

// Assign delivery person (admin only)
router.put('/:id/assign', authMiddleware.authorizeRole(['admin']), validate(deliverySchemas.assign), deliveryController.assignDeliveryPerson);

module.exports = router;