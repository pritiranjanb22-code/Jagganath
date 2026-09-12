const AuditLog = require('../models/audit.model');

const getAllLogs = async (req, res) => {
  try {
    const logs = await AuditLog.findAll();
    res.status(200).json({
      status: 'success',
      results: logs.length,
      data: { logs }
    });
  } catch (error) {
    console.error('Get all logs error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const getLogsByUserId = async (req, res) => {
  try {
    const userId = parseInt(req.params.userId, 10);
    
    // Customers can only view their own logs, admins can view any logs
    if (req.user.role !== 'admin' && req.user.id !== userId) {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    const logs = await AuditLog.findByUserId(userId);
    res.status(200).json({
      status: 'success',
      results: logs.length,
      data: { logs }
    });
  } catch (error) {
    console.error('Get user logs error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const getLogById = async (req, res) => {
  try {
    const log = await AuditLog.findById(req.params.id);
    if (!log) {
      return res.status(404).json({
        status: 'error',
        message: 'Audit log not found'
      });
    }

    // Check permissions
    if (req.user.role !== 'admin' && req.user.id !== log.user_id) {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    res.status(200).json({
      status: 'success',
      data: { log }
    });
  } catch (error) {
    console.error('Get log by id error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getAllLogs,
  getLogsByUserId,
  getLogById
};
