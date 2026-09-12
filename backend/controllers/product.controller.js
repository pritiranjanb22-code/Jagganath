const Product = require('../models/product.model');
const AuditLog = require('../models/audit.model');

const getAllProducts = async (req, res) => {
  try {
    const { category, search } = req.query;
    let products;

    if (category) {
      products = await Product.findByCategory(category);
    } else if (search) {
      products = await Product.searchByName(search);
    } else {
      products = await Product.findAll();
    }

    // Create audit log
    await AuditLog.create({
      user_id: req.user ? req.user.id : null,
      action_type: 'PRODUCT_LIST',
      action_details: `Retrieved list of products with category: ${category || 'all'}, search: ${search || 'none'}`
    });

    res.status(200).json({
      status: 'success',
      message: 'Products retrieved successfully',
      data: products
    });
  } catch (error) {
    console.error('Get all products error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    // Create audit log
    await AuditLog.create({
      user_id: req.user ? req.user.id : null,
      action_type: 'PRODUCT_VIEW',
      action_details: `Viewed product details for product ID ${id}`
    });

    res.status(200).json({
      status: 'success',
      message: 'Product retrieved successfully',
      data: product
    });
  } catch (error) {
    console.error('Get product by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const createProduct = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    const newProduct = await Product.create(req.body);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'PRODUCT_CREATE',
      action_details: `Created new product: ${newProduct.name} (ID: ${newProduct.id})`
    });

    res.status(201).json({
      status: 'success',
      message: 'Product created successfully',
      data: newProduct
    });
  } catch (error) {
    console.error('Create product error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    // Check if product exists
    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    const updatedProduct = await Product.update(id, req.body);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'PRODUCT_UPDATE',
      action_details: `Updated product: ${updatedProduct.name} (ID: ${updatedProduct.id})`
    });

    res.status(200).json({
      status: 'success',
      message: 'Product updated successfully',
      data: updatedProduct
    });
  } catch (error) {
    console.error('Update product error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    // Check if product exists
    const existingProduct = await Product.findById(id);
    if (!existingProduct) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found'
      });
    }

    const deletedProduct = await Product.delete(id);
    
    // Create audit log
    await AuditLog.create({
      user_id: req.user.id,
      action_type: 'PRODUCT_DELETE',
      action_details: `Deleted product: ${existingProduct.name} (ID: ${id})`
    });

    res.status(200).json({
      status: 'success',
      message: 'Product deleted successfully',
      data: deletedProduct
    });
  } catch (error) {
    console.error('Delete product error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};