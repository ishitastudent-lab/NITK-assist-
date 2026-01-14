
const authorizeRole = (requiredRole) => {
    return (req, res, next) => {
        // req.user is populated by your authMiddleware
        if (!req.user || req.user.role !== requiredRole) {
            return res.status(403).json({ 
                message: `Forbidden: This resource requires ${requiredRole} privileges` 
            });
        }
        next();
    };
};

module.exports = authorizeRole;