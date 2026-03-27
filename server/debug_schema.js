const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

(async () => {
    try {
        console.log("Checking tables in database...");
        const [tables] = await pool.query("SHOW TABLES");
        console.log("DATABASE CONNECTED");
        console.log("Tables:", tables.map(t => Object.values(t)[0]));


        console.log("\nChecking headers/columns for 'users' table...");
        try {
            const [columns] = await pool.query("DESCRIBE users");
            console.log(columns.map(c => `${c.Field} (${c.Type})`));
        } catch (e) {
            console.error("Error describing users table:", e.message);
        }

    } catch (err) {
        console.error("Database Error:", err);
    } finally {
        process.exit();
    }
})();
