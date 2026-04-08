const DisasterReport = require('../models/DisasterReport');

class ReportController {
  static async createReport(req, res) {
    try {
      const { disaster_type_id, title, description, latitude, longitude, location, severity, image_url } = req.body;

      const result = await DisasterReport.create({
        user_id: req.user.id,
        disaster_type_id,
        title,
        description,
        latitude,
        longitude,
        location,
        severity: severity || 'moderate',
        image_url
      });

      res.status(201).json({ message: 'Report created successfully', reportId: result.insertId });
    } catch (error) {
      res.status(500).json({ message: 'Report creation failed', error: error.message });
    }
  }

  static async getAllReports(req, res) {
    try {
      const reports = await DisasterReport.getAll();
      res.status(200).json({ reports });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch reports', error: error.message });
    }
  }

  static async getReportById(req, res) {
    try {
      const { id } = req.params;
      const report = await DisasterReport.getById(id);

      if (!report) {
        return res.status(404).json({ message: 'Report not found' });
      }

      res.status(200).json({ report });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch report', error: error.message });
    }
  }

  static async getMyReports(req, res) {
    try {
      const reports = await DisasterReport.getByUserId(req.user.id);
      res.status(200).json({ reports });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch reports', error: error.message });
    }
  }

  static async updateReport(req, res) {
    try {
      const { id } = req.params;
      const { status, severity, description } = req.body;

      // Check authorization (only admin or report creator)
      const report = await DisasterReport.getById(id);
      if (!report) {
        return res.status(404).json({ message: 'Report not found' });
      }

      if (report.user_id !== req.user.id && req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      await DisasterReport.update(id, { status, severity, description });
      res.status(200).json({ message: 'Report updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Report update failed', error: error.message });
    }
  }

  static async getReportsByStatus(req, res) {
    try {
      const { status } = req.params;
      const reports = await DisasterReport.getByStatus(status);
      res.status(200).json({ reports });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch reports', error: error.message });
    }
  }
}

module.exports = ReportController;
