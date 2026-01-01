const db = require('../config/db');

const updateStock = async (productId, userId, type, quantity, reason) => {
    const connection = await db.getConnection();
    
    try {
        await connection.beginTransaction();

        // 1. Get current stock levels
        const [product] = await connection.query(
            'SELECT current_stock, name FROM products WHERE id = ? FOR UPDATE', 
            [productId]
        );

        if (product.length === 0) throw new Error('Product not found');

        const currentStock = product[0].current_stock;
        let newStock;

        // 2. Calculate new stock
        if (type === 'IN') {
            newStock = currentStock + quantity;
        } else if (type === 'OUT') {
            if (currentStock < quantity) {
                throw new Error(`Insufficient stock for ${product[0].name}`);
            }
            newStock = currentStock - quantity;
        }

        // 3. Update Product table
        await connection.query(
            'UPDATE products SET current_stock = ? WHERE id = ?',
            [newStock, productId]
        );

        // 4. Create Stock Log entry
        await connection.query(
            'INSERT INTO stock_logs (product_id, user_id, type, quantity, reason) VALUES (?, ?, ?, ?, ?)',
            [productId, userId, type, quantity, reason]
        );

        await connection.commit();
        return { success: true, newStock };

    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

module.exports = { updateStock };