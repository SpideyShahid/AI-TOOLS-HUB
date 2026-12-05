const express = require("express");
const router = express.Router();

const {
    getTools,
    addTool,
    deleteTool,
    updateTool
} = require("../controllers/toolController");

const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

// Public route
router.get("/", getTools);

// Admin-only routes
router.post("/", authMiddleware, adminMiddleware, addTool);
router.delete("/:id", authMiddleware, adminMiddleware, deleteTool);
router.put("/:id", authMiddleware, adminMiddleware, updateTool);

module.exports = router;