const Order = require('../models/order.model');
const Product = require('../models/product.model');
const AuditLog = require('../models/audit.model');

const getAllOrders = async (req, res) => {
  try {
    let orders;

    // Admins can see all orders, regular users can only see their own orders
    if (req.user.role === 'admin') {
      orders = await Order.findAll();
    } else {
      orders = await Order.findByUserId(req.user.id);
    }

    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'ORDER_LIST',
      action_details: `Retrieved list of orders for user ID ${req.user.id}`
    });

    res.status(200).json({
      status: 'success',
      message: 'Orders retrieved successfully',
      data: orders
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const order = await Order.findById(id);
    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin
    if (order.user_id != req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    // Get order items
    const orderItems = await Order.getOrderItems(id);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'ORDER_VIEW',
      action_details: `Viewed order details for order ID ${id}`
    });

    res.status(200).json({
      status: 'success',
      message: 'Order retrieved successfully',
      data: {
        ...order,
        items: orderItems
      }
    });
  } catch (error) {
    console.error('Get order by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const createOrder = async (req, res) => {
  try {
    const { items, total_price } = req.body;
    
    // Create order
    const newOrder = await Order.create({
      user_id: req.user.id,
      total_price,
      status: 'pending'
    });

    // Add order items and update product stock
    for (const item of items) {
      // Add order item
      await Order.addOrderItem({
        order_id: newOrder.id,
        product_id: item.product_id,
        quantity: item.quantity,
        price: item.price
      });

      // Update product stock
      const product = await Product.findById(item.product_id);
      if (product) {
        const newStock = product.stock - item.quantity;
        if (newStock >= 0) {
          await Product.updateStock(item.product_id, newStock);
        }
      }
    }

    // Get order items for response
    const orderItems = await Order.getOrderItems(newOrder.id);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'ORDER_CREATE',
      action_details: `Created new order ID ${newOrder.id} with total price ${total_price}`
    });

    res.status(201).json({
      status: 'success',
      message: 'Order created successfully',
      data: {
        ...newOrder,
        items: orderItems
      }
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    // Check if order exists
    const existingOrder = await Order.findById(id);
    if (!existingOrder) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin
    if (existingOrder.user_id != req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    // Only admin can update order status
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Only admin can update order status'
      });
    }

    const updatedOrder = await Order.update(id, { status });
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'ORDER_UPDATE',
      action_details: `Updated order ID ${id} status to ${status}`
    });

    res.status(200).json({
      status: 'success',
      message: 'Order updated successfully',
      data: updatedOrder
    });
  } catch (error) {
    console.error('Update order error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if order exists
    const existingOrder = await Order.findById(id);
    if (!existingOrder) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found'
      });
    }

    // Check if user owns the order or is admin
    if (existingOrder.user_id != req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    const deletedOrder = await Order.delete(id);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'ORDER_DELETE',
      action_details: `Deleted order ID ${id}`
    });

    res.status(200).json({
      status: 'success',
      message: 'Order deleted successfully',
      data: deletedOrder
    });
  } catch (error) {
    console.error('Delete order error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
};