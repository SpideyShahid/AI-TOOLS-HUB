const express = require("express");
const router = express.Router();

const { rateLimit } = require("express-rate-limit");
const { adminLogin } = require("../controllers/authController");

// Login Rate Limiter
const adminLoginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    limit: 5, // Maximum 5 attempts
    message: {
        success: false,
        message: "Too many login attempts. Please try again after 15 minutes."
    },
    standardHeaders: "draft-8",
    legacyHeaders: false
});

// Admin Login
router.post("/admin-login", adminLoginLimiter, adminLogin);

module.exports = router;