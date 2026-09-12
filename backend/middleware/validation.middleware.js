const Joi = require('joi');

// User validation schemas
const userSchemas = {
  register: Joi.object({
    name: Joi.string().min(2).max(100).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().min(10).max(20).required(),
    address: Joi.string().max(500).required(),
    password: Joi.string().min(6).max(100).required()
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  update: Joi.object({
    name: Joi.string().min(2).max(100),
    email: Joi.string().email(),
    phone: Joi.string().min(10).max(20),
    address: Joi.string().max(500)
  })
};

// Product validation schemas
const productSchemas = {
  create: Joi.object({
    name: Joi.string().min(1).max(100).required(),
    category: Joi.string().min(1).max(50).required(),
    price: Joi.number().positive().required(),
    stock: Joi.number().integer().min(0).required(),
    description: Joi.string().max(1000),
    image_url: Joi.string().uri()
  }),

  update: Joi.object({
    name: Joi.string().min(1).max(100),
    category: Joi.string().min(1).max(50),
    price: Joi.number().positive(),
    stock: Joi.number().integer().min(0),
    description: Joi.string().max(1000),
    image_url: Joi.string().uri()
  })
};

// Order validation schemas
const orderSchemas = {
  create: Joi.object({
    user_id: Joi.number().integer().positive().required(),
    items: Joi.array().items(Joi.object({
      product_id: Joi.number().integer().positive().required(),
      quantity: Joi.number().integer().positive().required(),
      price: Joi.number().positive().required()
    })).required(),
    total_price: Joi.number().positive().required()
  }),

  update: Joi.object({
    status: Joi.string().valid('pending', 'confirmed', 'shipped', 'delivered', 'cancelled').required()
  })
};

// Delivery validation schemas (placeholder implementation)
const deliverySchemas = {
  // Create a new delivery record
  create: Joi.object({
    order_id: Joi.number().integer().positive().required(),
    delivery_address: Joi.string().max(500).required(),
    status: Joi.string().valid('pending', 'in_transit', 'delivered', 'failed').default('pending')
  }),
  // Update status of an existing delivery
  updateStatus: Joi.object({
    status: Joi.string().valid('pending', 'in_transit', 'delivered', 'failed').required()
  }),
  // Assign a delivery person to a delivery
  assign: Joi.object({
    deliveryPersonId: Joi.number().integer().positive().required()
  })
};

// Validation middleware function
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation error',
        details: error.details.map(detail => detail.message)
      });
    }
    next();
  };
};

module.exports = {
  userSchemas,
  productSchemas,
  orderSchemas,
  deliverySchemas,
  validate
};