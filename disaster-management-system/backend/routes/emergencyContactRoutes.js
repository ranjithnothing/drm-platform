const express = require('express');
const router = express.Router();
const EmergencyContactController = require('../controllers/EmergencyContactController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public routes
router.get('/', EmergencyContactController.getAllContacts);
router.get('/type/:type', EmergencyContactController.getContactsByType);
router.get('/city/:city', EmergencyContactController.getContactsByCity);
router.get('/:id', EmergencyContactController.getContactById);

// Protected admin routes
router.post('/', authMiddleware, adminMiddleware, EmergencyContactController.createContact);

module.exports = router;
