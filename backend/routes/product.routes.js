const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');
const { validate, productSchemas } = require('../middleware/validation.middleware');

// Get all products (public access)
router.get('/', productController.getAllProducts);

// Get product by ID (public access)
router.get('/:id', productController.getProductById);

// Create product (admin only)
router.post('/', authenticateToken, authorizeRole(['admin']), validate(productSchemas.create), productController.createProduct);

// Update product (admin only)
router.put('/:id', authenticateToken, authorizeRole(['admin']), validate(productSchemas.update), productController.updateProduct);

// Delete product (admin only)
router.delete('/:id', authenticateToken, authorizeRole(['admin']), productController.deleteProduct);

module.exports = router;