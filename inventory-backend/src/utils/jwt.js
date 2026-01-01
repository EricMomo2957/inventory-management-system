const jwt = require('jsonwebtoken');
require('dotenv').config();

const SECRET = process.env.JWT_SECRET || 'your_super_secret_key';

// Generate a token that expires in 24 hours
const generateToken = (payload) => {
    return jwt.sign(payload, SECRET, { expiresIn: '24h' });
};

// Verify a token
const verifyToken = (token) => {
    try {
        return jwt.verify(token, SECRET);
    } catch (error) {
        return null;
    }
};

module.exports = { generateToken, verifyToken };