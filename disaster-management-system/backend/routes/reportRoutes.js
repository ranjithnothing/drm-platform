const express = require('express');
const router = express.Router();
const ReportController = require('../controllers/ReportController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// Public routes
router.get('/all', ReportController.getAllReports);
router.get('/status/:status', ReportController.getReportsByStatus);
router.get('/:id', ReportController.getReportById);

// Protected routes
router.post('/', authMiddleware, ReportController.createReport);
router.get('/my/reports', authMiddleware, ReportController.getMyReports);
router.put('/:id', authMiddleware, ReportController.updateReport);

module.exports = router;
