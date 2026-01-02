const db = require('../config/db');

// Function to record stock in/out
const recordMovement = async (req, res) => {
    try {
        const { product_id, type, quantity } = req.body;
        // Your logic to insert into stock_movements table...
        res.status(201).json({ message: "Movement recorded" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Function to get all logs
const getStockLogs = async (req, res) => {
    try {
        const [logs] = await db.query('SELECT * FROM stock_movements ORDER BY created_at DESC');
        res.status(200).json(logs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CRITICAL: Export them as an object
module.exports = {
    recordMovement,
    getStockLogs
};