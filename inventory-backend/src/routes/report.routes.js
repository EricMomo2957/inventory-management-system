const express = require('express');
const router = express.Router();
// Ensure the controller name matches your file exactly (report.controller.js)
const reportController = require('../controllers/report.controller');
// Import both functions from your updated auth.middleware.js
const { protect, authorize } = require('../middlewares/auth.middleware');

// Use 'protect' to verify the user and 'authorize' to check their role
router.get('/stats', protect, authorize('Admin', 'Manager', 'Auditor'), reportController.getDashboardStats);

module.exports = router;