const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController'); // Ensure file name is correct
const { protect, authorize } = require('../middlewares/auth.middleware');

// Fix: Verify reportController.getDashboardStats exists
router.get('/stats', protect, authorize('Admin', 'Manager', 'Auditor'), reportController.getDashboardStats);

module.exports = router;