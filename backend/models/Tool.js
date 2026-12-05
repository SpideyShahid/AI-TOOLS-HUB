const { pool } = require("../config/db");

const Tool = {
    async getAll() {
        const result = await pool.query(
            "SELECT * FROM tools ORDER BY id DESC"
        );
        return result.rows;
    },

    async getById(id) {
        const result = await pool.query(
            "SELECT * FROM tools WHERE id = $1",
            [id]
        );
        return result.rows[0];
    },

    async create(tool) {
        const { name, logo, category, pricing, description, website } = tool;

        const result = await pool.query(
            `INSERT INTO tools 
            (name, logo, category, pricing, description, website)
            VALUES ($1, $2, $3, $4, $5, $6)
            RETURNING *`,
            [name, logo, category, pricing, description, website]
        );

        return result.rows[0];
    }
};

module.exports = Tool;