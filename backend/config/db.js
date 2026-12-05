const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

const connectDB = async () => {
    try {
        await pool.query("SELECT NOW()");
        console.log("Neon PostgreSQL Connected Successfully!");
    } catch (error) {
        console.error("Neon Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
module.exports.pool = pool;

const createTables = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS tools (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                logo VARCHAR(255) DEFAULT '🤖',
                category VARCHAR(100) NOT NULL,
                pricing VARCHAR(20) CHECK (pricing IN ('Free', 'Paid', 'Freemium')),
                description TEXT NOT NULL,
                website TEXT NOT NULL,
                "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        console.log("Tools Table Created Successfully!");
    } catch (error) {
        console.error("Table Creation Failed:", error.message);
    }
};

module.exports.createTables = createTables;