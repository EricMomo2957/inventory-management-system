const express = require('express');
const router = express.Router();
const { getDashboardSummary } = require('../controllers/reportController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Only Admins, Managers, and Auditors should see the full summary
router.get('/dashboard-summary', protect, getDashboardSummary);

module.exports = router;