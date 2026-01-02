const { verifyToken } = require('../utils/jwt');

// Middleware to protect routes - checks if the user is logged in
const protect = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    if (!decoded) {
        return res.status(401).json({ message: 'Invalid or expired token.' });
    }

    // Attach user info (id, role, etc.) to the request
    req.user = decoded; 
    next();
};

// Middleware for Role-Based Access Control (RBAC)
const authorize = (...roles) => {
    return (req, res, next) => {
        // req.user was set by the 'protect' middleware above
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `User role ${req.user.role} is not authorized to access this route` 
            });
        }
        next();
    };
};

// IMPORTANT: This must be an object so routes can destructure it
module.exports = { protect, authorize };