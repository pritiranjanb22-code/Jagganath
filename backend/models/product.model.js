const db = require('../config/db.config');

class Product {
  constructor(product) {
    this.name = product.name;
    this.category = product.category;
    this.price = product.price;
    this.stock = product.stock;
    this.description = product.description;
    this.image_url = product.image_url;
  }

  static async create(newProduct) {
    const query = `
      INSERT INTO Products (name, category, price, stock, description, image_url)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const values = [
      newProduct.name,
      newProduct.category,
      newProduct.price,
      newProduct.stock,
      newProduct.description,
      newProduct.image_url
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    const query = 'SELECT * FROM Products WHERE id = $1';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findAll() {
    const query = 'SELECT * FROM Products ORDER BY created_at DESC';
    try {
      const result = await db.query(query);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findByCategory(category) {
    const query = 'SELECT * FROM Products WHERE category = $1 ORDER BY created_at DESC';
    try {
      const result = await db.query(query, [category]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async searchByName(searchTerm) {
    const query = 'SELECT * FROM Products WHERE name ILIKE $1 ORDER BY created_at DESC';
    try {
      const result = await db.query(query, [`%${searchTerm}%`]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, productData) {
    const query = `
      UPDATE Products 
      SET name = $1, category = $2, price = $3, stock = $4, description = $5, image_url = $6, updated_at = NOW()
      WHERE id = $7
      RETURNING *
    `;
    const values = [
      productData.name,
      productData.category,
      productData.price,
      productData.stock,
      productData.description,
      productData.image_url,
      id
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    const query = 'DELETE FROM Products WHERE id = $1 RETURNING *';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async updateStock(id, newStock) {
    const query = 'UPDATE Products SET stock = $1, updated_at = NOW() WHERE id = $2 RETURNING *';
    try {
      const result = await db.query(query, [newStock, id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Product;