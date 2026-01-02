const app = require('./app');
require('dotenv').config();

// 1. Import your Route files
// Make sure these filenames match your 'routes' folder exactly!
const reportRoutes = require('./routes/reportRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/auth.routes'); // or authRoutes.js

// 2. Register Middleware / Routes
// These MUST come before app.listen
app.use('/api/reports', reportRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// 3. Start the Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📦 Database: ${process.env.DB_NAME || 'inventory_db'}`);
    console.log(`🔗 Reports route: http://localhost:${PORT}/api/reports/stats`);
});