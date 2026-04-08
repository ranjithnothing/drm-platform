const pool = require('../config/database');

class DisasterType {
  static async getAll() {
    const query = 'SELECT * FROM disaster_types ORDER BY name';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async getById(id) {
    const query = 'SELECT * FROM disaster_types WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async create(typeData) {
    const query = `INSERT INTO disaster_types (name, description, preparedness_tips) VALUES (?, ?, ?)`;
    const values = [typeData.name, typeData.description, typeData.preparedness_tips];
    const [result] = await pool.execute(query, values);
    return result;
  }
}

module.exports = DisasterType;
