const express = require('express');
const cors = require('cors');
const reportRoutes = require('./routes/report.routes');
const stockRoutes = require('./routes/stock.routes');
const productRoutes = require('./routes/product.routes');
// Import other routes as you build them

const app = express();

// Middleware
app.use(cors()); // Allows your React app (port 5173) to talk to this server (port 5000)
app.use(express.json()); // Allows the server to read JSON sent from the frontend

// Routes
app.use('/api/reports', reportRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/products', productRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong on the server!' });
});

module.exports = app;