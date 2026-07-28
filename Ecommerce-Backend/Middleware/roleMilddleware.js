var roleMiddleware = (requiredRole) => (req, res, next) => {
    if (!req.user) {
        return res.status(403).json({ message: "User not Authenticated" });
    }
    else if (req.user.role != requiredRole) {
        return res.status(403).json({ message: "Access Denied !" });
    }
    next();
}

module.exports.roleMiddleware = roleMiddleware;