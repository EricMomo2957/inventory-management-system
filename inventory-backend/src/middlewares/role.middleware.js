const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        // req.user was populated by the authMiddleware above
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                message: `Forbidden: This action requires ${allowedRoles.join(' or ')} permissions.` 
            });
        }
        next();
    };
};

module.exports = roleMiddleware;