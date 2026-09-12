const db = require('../config/db.config');

class AuditLog {
  constructor(log) {
    this.user_id = log.user_id;
    this.action_type = log.action_type;
    this.action_details = log.action_details;
  }

  static async create(newLog) {
    const query = `
      INSERT INTO AuditLogs (user_id, action_type, action_details)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const values = [
      newLog.user_id,
      newLog.action_type,
      newLog.action_details
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    const query = 'SELECT * FROM AuditLogs WHERE id = $1';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findByUserId(user_id) {
    const query = 'SELECT * FROM AuditLogs WHERE user_id = $1 ORDER BY timestamp DESC';
    try {
      const result = await db.query(query, [user_id]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findByActionType(action_type) {
    const query = 'SELECT * FROM AuditLogs WHERE action_type = $1 ORDER BY timestamp DESC';
    try {
      const result = await db.query(query, [action_type]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findAll() {
    const query = 'SELECT * FROM AuditLogs ORDER BY timestamp DESC';
    try {
      const result = await db.query(query);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async findByDateRange(startDate, endDate) {
    const query = `
      SELECT * FROM AuditLogs 
      WHERE timestamp BETWEEN $1 AND $2 
      ORDER BY timestamp DESC
    `;
    try {
      const result = await db.query(query, [startDate, endDate]);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    const query = 'DELETE FROM AuditLogs WHERE id = $1 RETURNING *';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = AuditLog;