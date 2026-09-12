const User = require('../models/user.model');
const AuditLog = require('../models/audit.model');

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'USER_LIST',
      action_details: 'Retrieved list of all users'
    });

    res.status(200).json({
      status: 'success',
      message: 'Users retrieved successfully',
      data: users
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if user is trying to access their own data or is admin
    if (req.user.id != id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'USER_VIEW',
      action_details: `Viewed user profile for user ID ${id}`
    });

    // Remove password from response
    const { password_hash, ...userWithoutPassword } = user;

    res.status(200).json({
      status: 'success',
      message: 'User retrieved successfully',
      data: userWithoutPassword
    });
  } catch (error) {
    console.error('Get user by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    // Check if user is trying to update their own data or is admin
    if (req.user.id != id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    // Check if user exists
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    const updatedUser = await User.update(id, updateData);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'USER_UPDATE',
      action_details: `Updated user profile for user ID ${id}`
    });

    // Remove password from response
    const { password_hash, ...userWithoutPassword } = updatedUser;

    res.status(200).json({
      status: 'success',
      message: 'User updated successfully',
      data: userWithoutPassword
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if user is trying to delete their own account or is admin
    if (req.user.id != id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    // Check if user exists
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    const deletedUser = await User.delete(id);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'USER_DELETE',
      action_details: `Deleted user account for user ID ${id}`
    });

    // Remove password from response
    const { password_hash, ...userWithoutPassword } = deletedUser;

    res.status(200).json({
      status: 'success',
      message: 'User deleted successfully',
      data: userWithoutPassword
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser
};