const pool = require('../config/database');

class EmergencyContact {
  static async getAll() {
    const query = 'SELECT * FROM emergency_contacts ORDER BY type';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async getById(id) {
    const query = 'SELECT * FROM emergency_contacts WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getByType(type) {
    const query = 'SELECT * FROM emergency_contacts WHERE type = ? ORDER BY name';
    const [rows] = await pool.execute(query, [type]);
    return rows;
  }

  static async getByCity(city) {
    const query = 'SELECT * FROM emergency_contacts WHERE city = ? ORDER BY type';
    const [rows] = await pool.execute(query, [city]);
    return rows;
  }

  static async create(contactData) {
    const query = `INSERT INTO emergency_contacts (name, type, phone, email, address, city, latitude, longitude) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [
      contactData.name, contactData.type, contactData.phone, contactData.email,
      contactData.address, contactData.city, contactData.latitude, contactData.longitude
    ];
    const [result] = await pool.execute(query, values);
    return result;
  }
}

module.exports = EmergencyContact;
