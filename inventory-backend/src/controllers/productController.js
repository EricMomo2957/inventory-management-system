const db = require('../config/db');

// @desc    Get all products
// @route   GET /api/products
exports.getProducts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products ORDER BY created_at DESC');
        res.status(200).json(rows);
    } catch (error) {
        console.error("Error fetching products:", error);
        res.status(500).json({ message: 'Error fetching products', error: error.message });
    }
};

// @desc    Create a new product
// @route   POST /api/products
// backend/controllers/productController.js

exports.createProduct = async (req, res) => {
    // We take 'quantity' from the frontend but map it to 'current_stock' for the DB
    const { name, description, price, quantity, sku } = req.body;
    
    try {
        const query = `
            INSERT INTO products (name, sku, description, price, current_stock, min_stock_level) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        // We set min_stock_level to 10 by default if you don't have a field for it yet
        await db.query(query, [name, sku, description, price, quantity, 10]);

        res.status(201).json({ message: 'Product created successfully' });
    } catch (error) {
        console.error("Database Error:", error);
        res.status(500).json({ message: 'Error creating product', error: error.message });
    }
};

// @desc    Update product details
// @route   PUT /api/products/:id
exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, description, category, price, quantity } = req.body;

    try {
        const query = 'UPDATE products SET name=?, description=?, category=?, price=?, quantity=? WHERE id=?';
        await db.query(query, [name, description, category, price, quantity, id]);
        res.status(200).json({ message: 'Product updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating product', error: error.message });
    }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM products WHERE id = ?', [id]);
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting product', error: error.message });
    }
};