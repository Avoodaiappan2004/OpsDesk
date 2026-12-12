
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const handleControllerError = require("../utils/handleControllerError");

const protect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer ")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({
            message: "Not authorized. Please login."
        });
    }

    let decoded;

    // Step 1: Verify JWT separately
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        if (
            error.name === "JsonWebTokenError" ||
            error.name === "TokenExpiredError" ||
            error.name === "NotBeforeError"
        ) {
            return res.status(401).json({
                message: "Invalid or expired token"
            });
        }

        return handleControllerError(res, error);
    }

    // Step 2: Fetch user from MongoDB
    try {
        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        req.user = user;
        return next();

    } catch (error) {
        return handleControllerError(res, error);
    }
};

const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === "admin") {
        return next();
    }

    return res.status(403).json({
        message: "Access denied. Admin only."
    });
};

module.exports = { protect, adminOnly };
