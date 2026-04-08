const pool = require('../config/database');

class DisasterReport {
  static async create(reportData) {
    const query = `INSERT INTO disaster_reports 
                   (user_id, disaster_type_id, title, description, latitude, longitude, location, severity, image_url) 
                   VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;
    const values = [
      reportData.user_id, reportData.disaster_type_id, reportData.title, reportData.description,
      reportData.latitude, reportData.longitude, reportData.location, reportData.severity, reportData.image_url
    ];
    const [result] = await pool.execute(query, values);
    return result;
  }

  static async getAll() {
    const query = `SELECT dr.*, dt.name as disaster_type, u.name as reporter_name 
                   FROM disaster_reports dr 
                   JOIN disaster_types dt ON dr.disaster_type_id = dt.id 
                   JOIN users u ON dr.user_id = u.id 
                   ORDER BY dr.created_at DESC`;
    const [rows] = await pool.execute(query);
    return rows;
  }

  static async getById(id) {
    const query = `SELECT dr.*, dt.name as disaster_type, u.name as reporter_name, u.phone, u.email 
                   FROM disaster_reports dr 
                   JOIN disaster_types dt ON dr.disaster_type_id = dt.id 
                   JOIN users u ON dr.user_id = u.id 
                   WHERE dr.id = ?`;
    const [rows] = await pool.execute(query, [id]);
    return rows[0];
  }

  static async getByUserId(userId) {
    const query = `SELECT dr.*, dt.name as disaster_type 
                   FROM disaster_reports dr 
                   JOIN disaster_types dt ON dr.disaster_type_id = dt.id 
                   WHERE dr.user_id = ? 
                   ORDER BY dr.created_at DESC`;
    const [rows] = await pool.execute(query, [userId]);
    return rows;
  }

  static async update(id, reportData) {
    const query = `UPDATE disaster_reports SET status = ?, severity = ?, description = ? WHERE id = ?`;
    const values = [reportData.status, reportData.severity, reportData.description, id];
    const [result] = await pool.execute(query, values);
    return result;
  }

  static async getByStatus(status) {
    const query = `SELECT dr.*, dt.name as disaster_type FROM disaster_reports dr 
                   JOIN disaster_types dt ON dr.disaster_type_id = dt.id 
                   WHERE dr.status = ? ORDER BY dr.created_at DESC`;
    const [rows] = await pool.execute(query, [status]);
    return rows;
  }
}

module.exports = DisasterReport;
