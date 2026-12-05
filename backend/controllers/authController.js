
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ADMIN LOGIN
exports.adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        if (!process.env.ADMIN_EMAIL ||
            !process.env.ADMIN_PASSWORD_HASH ||
            !process.env.JWT_SECRET) {
            return res.status(500).json({
                success: false,
                message: "Admin login is not configured."
            });
        }

        const isEmailCorrect =
            email.trim().toLowerCase() ===
            process.env.ADMIN_EMAIL.trim().toLowerCase();

        const isPasswordCorrect = await bcrypt.compare(
            password,
            process.env.ADMIN_PASSWORD_HASH
        );

        if (!isEmailCorrect || !isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const token = jwt.sign(
            { role: "admin" },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.status(200).json({
            success: true,
            message: "Admin login successful!",
            token
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Login failed. Please try again."
        });
    }
};
