const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');
const { validate, userSchemas } = require('../middleware/validation.middleware');

// Get all users (admin only)
router.get('/', authenticateToken, authorizeRole(['admin']), userController.getAllUsers);

// Get user by ID (user can get their own data, admin can get any user data)
router.get('/:id', authenticateToken, userController.getUserById);

// Update user (user can update their own data, admin can update any user data)
router.put('/:id', authenticateToken, validate(userSchemas.update), userController.updateUser);

// Delete user (user can delete their own account, admin can delete any user account)
router.delete('/:id', authenticateToken, authorizeRole(['admin']), userController.deleteUser);

module.exports = router;