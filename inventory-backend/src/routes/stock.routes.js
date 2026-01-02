const express = require('express');
const router = express.Router();
// 1. Ensure this filename matches: stockController.js or stock.controller.js
const stockController = require('../controllers/stockController'); 

// 2. Destructure the middleware functions correctly
const { protect, authorize } = require('../middlewares/auth.middleware');

// --- ROUTES ---

// POST /api/stock/move - Record a new stock in/out movement
// Using 'protect' to verify the user and 'authorize' for role checking
router.post('/move', protect, authorize('Admin', 'Manager', 'Staff'), stockController.recordMovement);

// GET /api/stock/logs - View history
router.get('/logs', protect, authorize('Admin', 'Manager'), stockController.getStockLogs);

module.exports = router;