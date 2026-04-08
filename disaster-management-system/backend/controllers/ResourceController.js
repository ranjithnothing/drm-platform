const ReliefResource = require('../models/ReliefResource');

class ResourceController {
  static async getAllResources(req, res) {
    try {
      const resources = await ReliefResource.getAll();
      res.status(200).json({ resources });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch resources', error: error.message });
    }
  }

  static async getResourcesByCity(req, res) {
    try {
      const { city } = req.params;
      const resources = await ReliefResource.getByCity(city);
      res.status(200).json({ resources });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch resources', error: error.message });
    }
  }

  static async getResourcesByType(req, res) {
    try {
      const { type } = req.params;
      const resources = await ReliefResource.getByType(type);
      res.status(200).json({ resources });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch resources', error: error.message });
    }
  }

  static async createResource(req, res) {
    try {
      // Only admin can create
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      const { name, type, quantity, location, city, contact_person, phone } = req.body;

      const result = await ReliefResource.create({
        name, type, quantity, location, city, contact_person, phone
      });

      res.status(201).json({ message: 'Resource created successfully', resourceId: result.insertId });
    } catch (error) {
      res.status(500).json({ message: 'Creation failed', error: error.message });
    }
  }

  static async updateResource(req, res) {
    try {
      // Only admin can update
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      const { id } = req.params;
      const { quantity, status } = req.body;

      await ReliefResource.update(id, { quantity, status });
      res.status(200).json({ message: 'Resource updated successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Update failed', error: error.message });
    }
  }
}

module.exports = ResourceController;
