const express = require('express');
const router = express.Router();
const auditController = require('../controllers/audit.controller');
const { authenticateToken, authorizeRole } = require('../middleware/auth.middleware');

// All audit routes require authentication
router.use(authenticateToken);

// Get all audit logs (Admin only)
router.get('/', authorizeRole(['admin']), auditController.getAllLogs);

// Get audit logs for a specific user (Admin or the user themselves)
router.get('/user/:userId', auditController.getLogsByUserId);

// Get specific audit log by ID (Admin or the owner of the audit log)
router.get('/:id', auditController.getLogById);

module.exports = router;
