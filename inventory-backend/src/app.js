const express = require('express');
const cors = require('cors');

// 1. Import Routes - Ensure these match your actual file names in src/routes/
// If you deleted the '.routes' version, use: require('./routes/productRoutes')
const reportRoutes = require('./routes/reportRoutes'); 
const stockRoutes = require('./routes/stock.routes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/auth.routes'); 

const app = express();

// 2. Middleware
app.use(cors()); // Allows React (port 5173) to communicate with this server
app.use(express.json()); // Allows the server to parse JSON from your forms

// 3. Register API Routes
app.use('/api/reports', reportRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// 4. Global Error Handler
// This catches any server-side crashes so the backend doesn't just die
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: 'Something went wrong on the server!',
        error: process.env.NODE_ENV === 'development' ? err.message : {}
    });
});

module.exports = app;