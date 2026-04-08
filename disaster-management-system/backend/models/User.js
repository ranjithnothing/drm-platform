const pool = require('../config/database');

class User {
  static async create(userData) {
    const query = `INSERT INTO users (name, email, password, phone, role, address, city, state, pincode) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [
      userData.name, userData.email, userData.password, userData.phone,
      userData.role || 'user', userData.address, userData.city, userData.state, userData.pincode
    ];
    const [result] = await pool.execute(query, values);
    return result;
  }

  static async findByEmail(email) {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.execute(query, [email]);
    return rows[0];
  }

  static async findById(id) {
    const query = 'SELECT * FROM users WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getAll() {
    const query = 'SELECT id, name, email, phone, role, city, created_at FROM users';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async update(id, userData) {
    const query = `UPDATE users SET name = ?, phone = ?, address = ?, city = ?, state = ?, pincode = ? 
                   WHERE id = ?`;
    const values = [userData.name, userData.phone, userData.address, userData.city, userData.state, userData.pincode, id];
    const [result] = await pool.execute(query, values);
    return result;
  }

  static async delete(id) {
    const query = 'DELETE FROM users WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return result;
  }
}

module.exports = User;
