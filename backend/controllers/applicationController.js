/**
 * Application Controller
 * This is similar to PHP's controller files that handle business logic
 * Instead of PHP functions, we use JavaScript async/await with Express
 */

const { pool } = require('../config/db'); // Import DB connection (like PHP's include 'db.php')

/**
 * Get all applications
 * Equivalent to PHP:
 * $sql = "SELECT * FROM applications ORDER BY created_at DESC";
 * $result = mysqli_query($conn, $sql);
 * $applications = [];
 * while($row = mysqli_fetch_assoc($result)) { $applications[] = $row; }
 * echo json_encode($applications);
 */
const getAllApplications = async (req, res) => {
    try {
        const [applications] = await pool.query(
            'SELECT * FROM applications ORDER BY created_at DESC'
        );
        
        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications
        });
    } catch (error) {
        console.error('Error fetching applications:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching applications',
            error: error.message
        });
    }
};

/**
 * Get single application by ID
 * Equivalent to PHP:
 * $id = $_GET['id'];
 * $stmt = mysqli_prepare($conn, "SELECT * FROM applications WHERE id = ?");
 * mysqli_stmt_bind_param($stmt, "i", $id);
 * mysqli_stmt_execute($stmt);
 * $result = mysqli_stmt_get_result($stmt);
 * $application = mysqli_fetch_assoc($result);
 */
const getApplicationById = async (req, res) => {
    try {
        const { id } = req.params; // Like PHP's $_GET['id']
        
        const [applications] = await pool.query(
            'SELECT * FROM applications WHERE id = ?',
            [id] // Parameterized query - like mysqli_prepare() in PHP (prevents SQL injection)
        );
        
        if (applications.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: applications[0]
        });
    } catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching application',
            error: error.message
        });
    }
};

/**
 * Create new application
 * Equivalent to PHP:
 * $name = $_POST['name'];
 * $portfolio_link = $_POST['portfolio_link'];
 * $sql = "INSERT INTO applications (name, portfolio_link, ...) VALUES (?, ?, ...)";
 * $stmt = mysqli_prepare($conn, $sql);
 * mysqli_stmt_bind_param($stmt, "ssi", $name, $portfolio_link, ...);
 * mysqli_stmt_execute($stmt);
 */
const createApplication = async (req, res) => {
    try {
        const { name, portfolio_link, years_experience, speedtest_url, status } = req.body;
        
        // Validation - similar to PHP's if(empty($_POST['name'])) checks
        if (!name || name.trim() === '') {
            return res.status(400).json({
                success: false,
                message: 'Name is required'
            });
        }
        
        const [result] = await pool.query(
            `INSERT INTO applications (name, portfolio_link, years_experience, speedtest_url, status) 
             VALUES (?, ?, ?, ?, ?)`,
            [
                name.trim(),
                portfolio_link || null,
                years_experience || 0,
                speedtest_url || null,
                status || 'pending'
            ]
        );
        
        // Fetch the newly created application
        const [newApplication] = await pool.query(
            'SELECT * FROM applications WHERE id = ?',
            [result.insertId] // insertId is like PHP's mysqli_insert_id($conn)
        );
        
        res.status(201).json({
            success: true,
            message: 'Application created successfully',
            data: newApplication[0]
        });
    } catch (error) {
        console.error('Error creating application:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating application',
            error: error.message
        });
    }
};

/**
 * Update application
 * Equivalent to PHP:
 * $id = $_PUT['id']; $name = $_PUT['name']; ...
 * $sql = "UPDATE applications SET name=?, portfolio_link=? WHERE id=?";
 * $stmt = mysqli_prepare($conn, $sql);
 * mysqli_stmt_bind_param($stmt, "ssi", $name, $portfolio_link, $id);
 * mysqli_stmt_execute($stmt);
 */
const updateApplication = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, portfolio_link, years_experience, speedtest_url, status } = req.body;
        
        // Check if application exists
        const [existing] = await pool.query(
            'SELECT * FROM applications WHERE id = ?',
            [id]
        );
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }
        
        // Update query - similar to PHP prepared statements
        const [result] = await pool.query(
            `UPDATE applications 
             SET name = ?, portfolio_link = ?, years_experience = ?, 
                 speedtest_url = ?, status = ?
             WHERE id = ?`,
            [
                name || existing[0].name,
                portfolio_link !== undefined ? portfolio_link : existing[0].portfolio_link,
                years_experience !== undefined ? years_experience : existing[0].years_experience,
                speedtest_url !== undefined ? speedtest_url : existing[0].speedtest_url,
                status || existing[0].status,
                id
            ]
        );
        
        // Fetch updated application
        const [updatedApplication] = await pool.query(
            'SELECT * FROM applications WHERE id = ?',
            [id]
        );
        
        res.status(200).json({
            success: true,
            message: 'Application updated successfully',
            data: updatedApplication[0]
        });
    } catch (error) {
        console.error('Error updating application:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating application',
            error: error.message
        });
    }
};

/**
 * Delete application
 * Equivalent to PHP:
 * $id = $_DELETE['id'];
 * $sql = "DELETE FROM applications WHERE id = ?";
 * $stmt = mysqli_prepare($conn, $sql);
 * mysqli_stmt_bind_param($stmt, "i", $id);
 * mysqli_stmt_execute($stmt);
 */
const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;
        
        // Check if exists
        const [existing] = await pool.query(
            'SELECT * FROM applications WHERE id = ?',
            [id]
        );
        
        if (existing.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }
        
        // Delete query
        await pool.query('DELETE FROM applications WHERE id = ?', [id]);
        
        res.status(200).json({
            success: true,
            message: 'Application deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting application:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while deleting application',
            error: error.message
        });
    }
};

/**
 * Update application status only
 * Quick status update endpoint
 */
const updateStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        const validStatuses = ['pending', 'reviewing', 'approved', 'rejected'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value'
            });
        }
        
        await pool.query(
            'UPDATE applications SET status = ? WHERE id = ?',
            [status, id]
        );
        
        const [updated] = await pool.query(
            'SELECT * FROM applications WHERE id = ?',
            [id]
        );
        
        res.status(200).json({
            success: true,
            message: 'Status updated successfully',
            data: updated[0]
        });
    } catch (error) {
        console.error('Error updating status:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating status',
            error: error.message
        });
    }
};

// Export all controller functions
// Similar to PHP's return or including functions
module.exports = {
    getAllApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication,
    updateStatus
};
