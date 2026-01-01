// src/controllers/product.controller.js
const db = require('../config/db');

// 1. Get all products
const getAllProducts = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products');
        res.json(rows);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Create a product
const createProduct = async (req, res) => {
    try {
        const { sku, name, category_id, supplier_id, price, min_stock_level } = req.body;
        await db.query(
            'INSERT INTO products (sku, name, category_id, supplier_id, price, min_stock_level) VALUES (?, ?, ?, ?, ?, ?)',
            [sku, name, category_id, supplier_id, price, min_stock_level]
        );
        res.status(201).json({ message: "Product created successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Delete a product (THIS WAS MISSING)
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query('DELETE FROM products WHERE id = ?', [id]);
        res.json({ message: "Product deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Get single product (Useful for the Edit page)
const getProductById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ message: "Not found" });
        res.json(rows[0]);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// IMPORTANT: Ensure EVERY function used in routes is listed here!
module.exports = {
    getAllProducts,
    createProduct,
    deleteProduct,
    getProductById
};