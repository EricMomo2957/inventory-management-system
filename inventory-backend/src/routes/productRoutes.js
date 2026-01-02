const express = require('express');
const router = express.Router();

// 1. Import the controller
// Note: We import the whole object so we can use productController.methodName
const productController = require('../controllers/productController');

// 2. Import the middlewares
// Path: ../middlewares/auth.middleware.js (Ensure the 's' in middlewares and the dot)
const { protect, authorize } = require('../middlewares/auth.middleware');

// --- ROUTES ---

// GET /api/products - All authenticated users can view inventory
router.get('/', protect, productController.getProducts);

// POST /api/products - Only Admin and Manager can add new items
router.post('/', protect, authorize('Admin', 'Manager'), productController.createProduct);

// PUT /api/products/:id - Only Admin and Manager can update stock/details
router.put('/:id', protect, authorize('Admin', 'Manager'), productController.updateProduct);

// DELETE /api/products/:id - Restricted to Admin only
router.delete('/:id', protect, authorize('Admin'), productController.deleteProduct);

module.exports = router;