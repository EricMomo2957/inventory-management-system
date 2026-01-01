const db = require('../config/db');

const getStockStats = async () => {
    // Fetches product names and their current stock for the Bar Chart
    const [rows] = await db.query(
        'SELECT name, current_stock, min_stock_level FROM products ORDER BY current_stock ASC'
    );
    return rows;
};

const getMovementTrends = async () => {
    // Groups stock movements by day for the last 7 days for the Line Chart
    const [rows] = await db.query(`
        SELECT 
            DATE(created_at) as date,
            SUM(CASE WHEN type = 'IN' THEN quantity ELSE 0 END) as in_count,
            SUM(CASE WHEN type = 'OUT' THEN quantity ELSE 0 END) as out_count
        FROM stock_logs
        WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
        GROUP BY DATE(created_at)
        ORDER BY date ASC
    `);
    return rows;
};

module.exports = { getStockStats, getMovementTrends };