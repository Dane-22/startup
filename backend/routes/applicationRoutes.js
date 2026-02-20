/**
 * Application Routes
 * This is similar to PHP's routing where we define URL patterns
 * In PHP frameworks like Laravel, this would be routes/web.php or routes/api.php
 * 
 * Instead of PHP's:
 * if ($_SERVER['REQUEST_METHOD'] === 'GET' && $_GET['route'] === 'applications') { ... }
 * 
 * We use Express Router which is cleaner and more organized
 */

const express = require('express');
const router = express.Router(); // Create a router instance - similar to PHP's route group

// Import controller functions
// Like PHP's: require_once 'controllers/ApplicationController.php';
const {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication,
    updateStatus
} = require('../controllers/applicationController');

/**
 * Route Definitions
 * 
 * In PHP, we might write:
 * Router::get('/applications', 'ApplicationController@index');
 * Router::post('/applications', 'ApplicationController@store');
 * 
 * In Express, we chain methods:
 */

// GET /api/applications - Get all applications
// Equivalent to PHP's: if ($_SERVER['REQUEST_METHOD'] === 'GET') { $controller->index(); }
router.get('/', getAllApplications);

// GET /api/applications/:id - Get single application
// :id is a URL parameter - like PHP's $_GET['id']
router.get('/:id', getApplicationById);

// POST /api/applications - Create new application (dashboard/internal use)
// Equivalent to PHP: if ($_SERVER['REQUEST_METHOD'] === 'POST') { $controller->store(); }
router.post('/', createApplication);

// POST /api/apply - Public application submission endpoint
// This is the route used by the LandingPage form
// Similar to PHP's: if ($_POST['action'] === 'apply') { processApplication(); }
router.post('/apply', createApplication);

// PUT /api/applications/:id - Update application
// Equivalent to PHP: if ($_SERVER['REQUEST_METHOD'] === 'PUT') { $controller->update(); }
router.put('/:id', updateApplication);

// PATCH /api/applications/:id/status - Update status only
router.patch('/:id/status', updateStatus);

// DELETE /api/applications/:id - Delete application
// Equivalent to PHP: if ($_SERVER['REQUEST_METHOD'] === 'DELETE') { $controller->destroy(); }
router.delete('/:id', deleteApplication);

// Export router
// Similar to PHP's returning routes to be registered in main application
module.exports = router;
