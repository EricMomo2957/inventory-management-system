const db = require('../config/db'); // Your DB connection

exports.getDashboardSummary = async (req, res) => {
    try {
        // 1. Get Total Products count
        const [productCount] = await db.query('SELECT COUNT(*) as total FROM products');

        // 2. Get Low Stock Count (where stock is less than 10)
        const [lowStock] = await db.query('SELECT COUNT(*) as total FROM products WHERE quantity < 10');

        // 3. Get 5 Recent Stock Movements with product names
        const [recentLogs] = await db.query(`
            SELECT sm.id, p.name as product_name, sm.type, sm.quantity, sm.created_at 
            FROM stock_movements sm
            JOIN products p ON sm.product_id = p.id
            ORDER BY sm.created_at DESC 
            LIMIT 5
        `);

        res.status(200).json({
            totalProducts: productCount[0].total,
            lowStockCount: lowStock[0].total,
            recentLogs: recentLogs
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error fetching dashboard data' });
    }
};