const { verifyToken } = require('../utils/jwt');

const authMiddleware = (req, res, next) => {
    // Look for token in 'Authorization' header: "Bearer <token>"
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded) {
        return res.status(401).json({ message: 'Invalid or expired token.' });
    }

    // Attach user info to the request object so controllers can use it
    req.user = decoded; 
    next();
};

module.exports = authMiddleware;