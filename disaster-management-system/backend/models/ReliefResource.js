const pool = require('../config/database');

class RelieveResource {
  static async getAll() {
    const query = 'SELECT * FROM relief_resources WHERE status = "active" ORDER BY type';
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async getById(id) {
    const query = 'SELECT * FROM relief_resources WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getByCity(city) {
    const query = 'SELECT * FROM relief_resources WHERE city = ? AND status = "active" ORDER BY type';
    const [rows] = await pool.execute(query, [city]);
    return rows;
  }

  static async getByType(type) {
    const query = 'SELECT * FROM relief_resources WHERE type = ? AND status = "active" ORDER BY location';
    const [rows] = await pool.execute(query, [type]);
    return rows;
  }

  static async create(resourceData) {
    const query = `INSERT INTO relief_resources (name, type, quantity, location, city, contact_person, phone, status) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [
      resourceData.name, resourceData.type, resourceData.quantity, resourceData.location,
      resourceData.city, resourceData.contact_person, resourceData.phone, resourceData.status || 'active'
    ];
    const [result] = await pool.execute(query, values);
    return result;
  }

  static async update(id, resourceData) {
    const query = `UPDATE relief_resources SET quantity = ?, status = ? WHERE id = ?`;
    const values = [resourceData.quantity, resourceData.status, id];
    const [result] = await pool.execute(query, values);
    return result;
  }
}

module.exports = RelieveResource;
