const express = require('express');
const router = express.Router();
const { 
    getProducts, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');

// Public or General Access: All logged-in users can see products
router.get('/', protect, getProducts);

// Protected: Only Admins and Managers can add, edit, or delete products
router.post('/', protect, authorize('Admin', 'Manager'), createProduct);
router.put('/:id', protect, authorize('Admin', 'Manager'), updateProduct);
router.delete('/:id', protect, authorize('Admin'), deleteProduct); // Only Admin can delete

module.exports = router;

const { 
    getProducts, 
    createProduct, 
    updateProduct, 
    deleteProduct 
} = require('../controllers/productController');