const DisasterType = require('../models/DisasterType');

class DisasterTypeController {
  static async getAllTypes(req, res) {
    try {
      const types = await DisasterType.getAll();
      res.status(200).json({ types });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch disaster types', error: error.message });
    }
  }

  static async getTypeById(req, res) {
    try {
      const { id } = req.params;
      const type = await DisasterType.getById(id);

      if (!type) {
        return res.status(404).json({ message: 'Disaster type not found' });
      }

      res.status(200).json({ type });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch disaster type', error: error.message });
    }
  }

  static async createType(req, res) {
    try {
      // Only admin can create
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      const { name, description, preparedness_tips } = req.body;

      const result = await DisasterType.create({
        name, description, preparedness_tips
      });

      res.status(201).json({ message: 'Disaster type created successfully', typeId: result.insertId });
    } catch (error) {
      res.status(500).json({ message: 'Creation failed', error: error.message });
    }
  }
}

module.exports = DisasterTypeController;
