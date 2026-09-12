const db = require('../config/db.config');

class User {
  constructor(user) {
    this.name = user.name;
    this.email = user.email;
    this.phone = user.phone;
    this.address = user.address;
    this.role = user.role || 'customer';
    this.password_hash = user.password_hash;
  }

  static async create(newUser) {
    const query = `
      INSERT INTO Users (name, email, phone, address, role, password_hash)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *
    `;
    const values = [
      newUser.name,
      newUser.email,
      newUser.phone,
      newUser.address,
      newUser.role,
      newUser.password_hash
    ];
    
    try {
      const result = await db.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findById(id) {
    const query = 'SELECT * FROM Users WHERE id = $1';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM Users WHERE email = $1';
    try {
      const result = await db.query(query, [email]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async findAll() {
    const query = 'SELECT id, name, email, phone, address, role, created_at, updated_at FROM Users';
    try {
      const result = await db.query(query);
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, userData) {
    const query = `
      UPDATE Users 
      SET name = $1, email = $2, phone = $3, address = $4, role = $5, updated_at = NOW()
      WHERE id = $6
      RETURNING id, name, email, phone, address, role, created_at, updated_at
    `;
    const values = [
      userData.name,
      userData.email,
      userData.phone,
      userData.address,
      userData.role,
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
    const query = 'DELETE FROM Users WHERE id = $1 RETURNING *';
    try {
      const result = await db.query(query, [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async updatePassword(id, password_hash) {
    const query = 'UPDATE Users SET password_hash = $1, updated_at = NOW() WHERE id = $2 RETURNING *';
    try {
      const result = await db.query(query, [password_hash, id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

module.exports = User;