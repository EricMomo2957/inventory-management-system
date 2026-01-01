const reportService = require('../services/report.service');

const getDashboardStats = async (req, res) => {
    try {
        const stats = await reportService.getStockStats();
        const trends = await reportService.getMovementTrends();
        
        res.status(200).json({ stats, trends });
    } catch (error) {
        res.status(500).json({ message: "Error generating reports" });
    }
};

module.exports = { getDashboardStats };