const roleMiddleware = (...allowedRoles) => {

    return (req, res, next) => {

        // USER ROLE
        const userRole = req.user.role;

        // CHECK ROLE
        if (!allowedRoles.includes(userRole)) {

            return res.status(403).json({
                message: "Access denied"
            });
        }

        next();
    };
};

module.exports = roleMiddleware;