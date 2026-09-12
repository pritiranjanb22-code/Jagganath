const db = require('../config/db.config');

class Delivery {
  constructor(delivery) {
    this.order_id = delivery.order_id;
    this.delivery_person = delivery.delivery_person;
    this.status = delivery.status || 'assigned';
    this.estimated_delivery = delivery.estimated_delivery;
  }

  static async create(newDelivery) {
    const query = `
      INSERT INTO Deliveries (order_id, delivery_person, status, estimated_delivery)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const values = [
      newDelivery.order_id,
      newDelivery.delivery_person,
      newDelivery.status,
      newDelivery.estimated_delivery
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    const query = 'SELECT * FROM Deliveries WHERE id = $1';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findByOrderId(order_id) {
    const query = 'SELECT * FROM Deliveries WHERE order_id = $1';
    try {
      const result = await db.query(query, [order_id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findByDeliveryPerson(delivery_person) {
    const query = 'SELECT * FROM Deliveries WHERE delivery_person = $1 ORDER BY created_at DESC';
    try {
      const result = await db.query(query, [delivery_person]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findByStatus(status) {
    const query = 'SELECT * FROM Deliveries WHERE status = $1 ORDER BY created_at DESC';
    try {
      const result = await db.query(query, [status]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findAll() {
    const query = 'SELECT * FROM Deliveries ORDER BY created_at DESC';
    try {
      const result = await db.query(query);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, deliveryData) {
    const query = `
      UPDATE Deliveries 
      SET status = $1, estimated_delivery = $2, updated_at = NOW()
      WHERE id = $3
      RETURNING *
    `;
    const values = [
      deliveryData.status,
      deliveryData.estimated_delivery,
      id
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async assignDeliveryPerson(id, delivery_person) {
    const query = `
      UPDATE Deliveries 
      SET delivery_person = $1, status = 'assigned', updated_at = NOW()
      WHERE id = $2
      RETURNING *
    `;
    try {
      const result = await db.query(query, [delivery_person, id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    const query = 'DELETE FROM Deliveries WHERE id = $1 RETURNING *';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Delivery;