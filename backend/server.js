const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const { createTables } = require("./config/db");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const toolRoutes = require("./routes/toolRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/api/tools", toolRoutes);
app.use("/api/auth", authRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to AI Tools Hub API!");
});

// Test Route
app.get("/api/test", (req, res) => {
    res.json({
        success: true,
        message: "AI Tools Hub Backend is Working!"
    });
});

// Start Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();
        await createTables();

        app.listen(PORT, () => {
            console.log(`AI Tools Hub Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server Startup Failed:", error.message);
        process.exit(1);
    }
};

startServer();