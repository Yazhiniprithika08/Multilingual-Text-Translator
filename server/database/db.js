const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const mysql = require('mysql2');

const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 3,
    queueLimit: 0
});

pool.getConnection((err, connection) => {
    if (err) {
        console.error("DATABASE CONNECTION FAILED:", err.code, err.message);
    } else {
        console.log("DATABASE CONNECTED SUCCESSFULLY");
        connection.release();
    }
});

module.exports = pool.promise();
