const app = require('./app');
require('dotenv').config();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📦 Database: ${process.env.DB_NAME || 'inventory_db'}`);
});

// Inside your backend server.js
const reportRoutes = require('./routes/reportRoutes');

app.use('/api/reports', reportRoutes);