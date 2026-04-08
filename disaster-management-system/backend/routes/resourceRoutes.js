const express = require('express');
const router = express.Router();
const ResourceController = require('../controllers/ResourceController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public routes
router.get('/', ResourceController.getAllResources);
router.get('/city/:city', ResourceController.getResourcesByCity);
router.get('/type/:type', ResourceController.getResourcesByType);

// Protected admin routes
router.post('/', authMiddleware, adminMiddleware, ResourceController.createResource);
router.put('/:id', authMiddleware, adminMiddleware, ResourceController.updateResource);

module.exports = router;
