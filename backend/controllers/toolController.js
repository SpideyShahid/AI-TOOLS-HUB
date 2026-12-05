const Tool = require("../models/Tool");

// GET ALL TOOLS
exports.getTools = async (req, res) => {
    try {
        const tools = await Tool.getAll();

        res.status(200).json({
            success: true,
            tools
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ADD NEW TOOL
exports.addTool = async (req, res) => {
    try {
        const { name, logo, category, pricing, description, website } = req.body;

        if (!name || !category || !pricing || !description || !website) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const newTool = await Tool.create({
            name,
            logo,
            category,
            pricing,
            description,
            website
        });

        res.status(201).json({
            success: true,
            message: "AI Tool Added Successfully!",
            tool: newTool
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE TOOL
exports.deleteTool = async (req, res) => {
    try {
        const tool = await Tool.getById(req.params.id);

        if (!tool) {
            return res.status(404).json({
                success: false,
                message: "Tool not found"
            });
        }

        await require("../config/db").pool.query(
            "DELETE FROM tools WHERE id = $1",
            [req.params.id]
        );

        res.status(200).json({
            success: true,
            message: "Tool Deleted Successfully!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE AI TOOL
exports.updateTool = async (req, res) => {
    try {
        const { name, logo, category, pricing, description, website } = req.body;
        const { id } = req.params;

        const result = await require("../config/db").pool.query(
            `UPDATE tools
             SET name = $1,
                 logo = $2,
                 category = $3,
                 pricing = $4,
                 description = $5,
                 website = $6,
                 "updatedAt" = NOW()
             WHERE id = $7
             RETURNING *`,
            [name, logo, category, pricing, description, website, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "AI Tool not found!"
            });
        }

        res.json({
            success: true,
            message: "AI Tool Updated Successfully!",
            tool: result.rows[0]
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};