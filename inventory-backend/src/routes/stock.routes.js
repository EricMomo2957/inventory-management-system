const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stock.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Apply authMiddleware so we know WHO is moving the stock
router.post('/move', authMiddleware, stockController.handleStockMovement);

module.exports = router;