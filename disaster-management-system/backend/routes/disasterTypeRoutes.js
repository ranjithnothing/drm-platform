const express = require('express');
const router = express.Router();
const DisasterTypeController = require('../controllers/DisasterTypeController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public routes
router.get('/', DisasterTypeController.getAllTypes);
router.get('/:id', DisasterTypeController.getTypeById);

// Protected admin routes
router.post('/', authMiddleware, adminMiddleware, DisasterTypeController.createType);

module.exports = router;
