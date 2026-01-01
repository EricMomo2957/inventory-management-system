const inventoryService = require('../services/inventory.service');

const handleStockMovement = async (req, res) => {
    const { productId, type, quantity, reason } = req.body;
    const userId = req.user.id; // Assuming user is attached by authMiddleware

    // Basic validation
    if (!productId || !type || !quantity || quantity <= 0) {
        return res.status(400).json({ message: "Invalid input data" });
    }

    try {
        const result = await inventoryService.updateStock(
            productId, 
            userId, 
            type.toUpperCase(), 
            parseInt(quantity), 
            reason
        );

        res.status(200).json({
            message: `Stock ${type} successful`,
            newStock: result.newStock
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { handleStockMovement };