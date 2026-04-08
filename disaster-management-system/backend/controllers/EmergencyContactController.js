const EmergencyContact = require('../models/EmergencyContact');

class EmergencyContactController {
  static async getAllContacts(req, res) {
    try {
      const contacts = await EmergencyContact.getAll();
      res.status(200).json({ contacts });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch contacts', error: error.message });
    }
  }

  static async getContactsByType(req, res) {
    try {
      const { type } = req.params;
      const contacts = await EmergencyContact.getByType(type);
      res.status(200).json({ contacts });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch contacts', error: error.message });
    }
  }

  static async getContactsByCity(req, res) {
    try {
      const { city } = req.params;
      const contacts = await EmergencyContact.getByCity(city);
      res.status(200).json({ contacts });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch contacts', error: error.message });
    }
  }

  static async getContactById(req, res) {
    try {
      const { id } = req.params;
      const contact = await EmergencyContact.getById(id);

      if (!contact) {
        return res.status(404).json({ message: 'Contact not found' });
      }

      res.status(200).json({ contact });
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch contact', error: error.message });
    }
  }

  static async createContact(req, res) {
    try {
      // Only admin can create contacts
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Unauthorized' });
      }

      const { name, type, phone, email, address, city, latitude, longitude } = req.body;

      const result = await EmergencyContact.create({
        name, type, phone, email, address, city, latitude, longitude
      });

      res.status(201).json({ message: 'Contact created successfully', contactId: result.insertId });
    } catch (error) {
      res.status(500).json({ message: 'Contact creation failed', error: error.message });
    }
  }
}

module.exports = EmergencyContactController;
