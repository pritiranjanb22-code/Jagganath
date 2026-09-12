const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { validate, userSchemas } = require('../middleware/validation.middleware');

// Register route
router.post('/register', validate(userSchemas.register), authController.register);

// Login route
router.post('/login', validate(userSchemas.login), authController.login);

// Logout route
router.post('/logout', authController.logout);

module.exports = router;