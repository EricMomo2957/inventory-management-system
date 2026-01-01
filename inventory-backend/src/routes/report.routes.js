const express = require('express');
const router = express.Router();
const reportController = require('../controllers/report.controller');
const auth = require('../middlewares/auth.middleware');
const checkRole = require('../middlewares/role.middleware');

// Only allow Admin, Manager, or Auditor to see reports
router.get('/stats', auth, checkRole(['Admin', 'Manager', 'Auditor']), reportController.getDashboardStats);

module.exports = router;