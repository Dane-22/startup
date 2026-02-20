/**
 * VA Startup Application System - Main Server Entry Point
 * This is similar to PHP's index.php or bootstrap file
 * 
 * In PHP, we typically use:
 * - require_once 'config/database.php';
 * - require_once 'routes/web.php';
 * - header('Content-Type: application/json');
 * 
 * In Node.js/Express, we use:
 * - require() for imports
 * - Middleware for CORS and JSON parsing
 * - app.listen() instead of running on Apache/Nginx
 */

require('dotenv').config(); // Load environment variables (like PHP's $_ENV)

const express = require('express');
const cors = require('cors');

// Import database connection
// Similar to PHP's: require_once 'config/db.php';
const { testConnection } = require('./config/db');

// Import route files
// Similar to PHP's: require_once 'routes/application_routes.php';
const applicationRoutes = require('./routes/applicationRoutes');

// Initialize Express app
// Similar to creating a new PHP application instance
const app = express();
const PORT = process.env.PORT || 5000;

/**
 * Middleware Setup
 * These are like PHP's middleware or header configurations
 */

// Enable CORS - allows frontend to communicate with backend
// Similar to PHP's: header("Access-Control-Allow-Origin: *");
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Parse JSON request bodies
// Similar to PHP's: $data = json_decode(file_get_contents('php://input'), true);
app.use(express.json());

// Parse URL-encoded bodies
// Similar to PHP automatically populating $_POST
app.use(express.urlencoded({ extended: true }));

/**
 * Route Registration
 * Like PHP's route definitions in a routing file
 */

// Health check endpoint
// Similar to PHP's: if ($_GET['route'] === '/') { echo "API is running"; }
app.get('/', (req, res) => {
    res.json({
        message: 'VA Startup Application System API',
        version: '1.0.0',
        status: 'running',
        timestamp: new Date().toISOString() // Like PHP's date('Y-m-d H:i:s')
    });
});

// Mount application routes at /api/applications
// Similar to PHP's: Router::group('/api/applications', ...)
// All routes in applicationRoutes will be prefixed with /api/applications
app.use('/api/applications', applicationRoutes);

/**
 * 404 Handler - Route not found
 * Similar to PHP's: if (!isset($route)) { http_response_code(404); echo "Not Found"; }
 */
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
        path: req.originalUrl,
        method: req.method
    });
});

/**
 * Error Handling Middleware
 * Catches any errors thrown in route handlers
 * Similar to PHP's try-catch blocks or error handlers
 */
app.use((err, req, res, next) => {
    console.error('Server Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

/**
 * Start Server
 * Similar to PHP running on a web server (Apache/Nginx)
 * In Node.js, the app listens directly on a port
 */
const startServer = async () => {
    try {
        // Test database connection before starting server
        await testConnection();
        
        app.listen(PORT, () => {
            console.log(`
========================================
  VA Startup Application System
========================================
  Server running on port: ${PORT}
  API Endpoint: http://localhost:${PORT}/api/applications
  Environment: ${process.env.NODE_ENV || 'development'}
========================================
            `);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

// Start the application
startServer();
