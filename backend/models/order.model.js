const db = require('../config/db.config');

class Order {
  constructor(order) {
    this.user_id = order.user_id;
    this.total_price = order.total_price;
    this.status = order.status || 'pending';
  }

  static async create(newOrder) {
    const query = `
      INSERT INTO Orders (user_id, total_price, status)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [
      newOrder.user_id,
      newOrder.total_price,
      newOrder.status
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    const query = 'SELECT * FROM Orders WHERE id = $1';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findByUserId(user_id) {
    const query = 'SELECT * FROM Orders WHERE user_id = $1 ORDER BY created_at DESC';
    try {
      const result = await db.query(query, [user_id]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findAll() {
    const query = 'SELECT * FROM Orders ORDER BY created_at DESC';
    try {
      const result = await db.query(query);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findByStatus(status) {
    const query = 'SELECT * FROM Orders WHERE status = $1 ORDER BY created_at DESC';
    try {
      const result = await db.query(query, [status]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, orderData) {
    const query = `
      UPDATE Orders 
      SET status = $1, updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `;
    const values = [
      orderData.status,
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
    const query = 'DELETE FROM Orders WHERE id = $1 RETURNING *';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Order Items methods
  static async addOrderItem(orderItem) {
    const query = `
      INSERT INTO OrderItems (order_id, product_id, quantity, price)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const values = [
      orderItem.order_id,
      orderItem.product_id,
      orderItem.quantity,
      orderItem.price
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async getOrderItems(order_id) {
    const query = `
      SELECT oi.*, p.name as product_name, p.image_url
      FROM OrderItems oi
      JOIN Products p ON oi.product_id = p.id
      WHERE oi.order_id = $1
    `;
    try {
      const result = await db.query(query, [order_id]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Order;