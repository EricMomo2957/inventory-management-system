// src/routes/product.routes.js
const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const checkRole = require('../middlewares/role.middleware');
const productController = require('../controllers/product.controller');

// ANY logged-in user can view products
router.get('/', auth, productController.getAllProducts);

// ONLY Admin or Manager can create products
router.post('/', auth, checkRole(['Admin', 'Manager']), productController.createProduct);

// ONLY Admin can delete products
router.delete('/:id', auth, checkRole(['Admin']), productController.deleteProduct);

module.exports = router;