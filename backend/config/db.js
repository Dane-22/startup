/**
 * Database Configuration Module
 * This acts like a PHP database connection include file (e.g., db_connect.php)
 * Instead of mysqli_connect(), we use mysql2 connection pool for better performance
 */

require('dotenv').config(); // Load environment variables - similar to PHP's $_ENV

const mysql = require('mysql2/promise');

/**
 * Create a connection pool
 * Similar to PHP's persistent connections but more efficient
 * Instead of creating new connections for each request, we reuse them
 */
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',      // Equivalent to $db_host in PHP
    user: process.env.DB_USER || 'root',          // Equivalent to $db_user in PHP
    password: process.env.DB_PASS || '',          // Equivalent to $db_pass in PHP
    database: process.env.DB_NAME || 'va_startup_db', // Equivalent to $db_name in PHP
    waitForConnections: true,
    connectionLimit: 10,     // Max 10 concurrent connections (like PHP max connections)
    queueLimit: 0            // Unlimited queue
});

/**
 * Test database connection
 * Similar to PHP: if (!$conn) { die("Connection failed"); }
 */
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log('MySQL Database Connected Successfully!');
        connection.release();
    } catch (error) {
        console.error('Database Connection Failed:', error.message);
        process.exit(1); // Exit process if DB fails - similar to die() in PHP
    }
};

// Export the pool for use in controllers
// Similar to PHP: return $conn; or global $conn;
module.exports = { pool, testConnection };
