/**
 * SQL Schema for VA Startup Application System
 * Run this in your MySQL database (via phpMyAdmin or MySQL CLI)
 * 
 * This is equivalent to running SQL queries in PHPMyAdmin or using
 * PHP's mysqli_query($conn, "CREATE TABLE...") 
 */

-- Create the database
CREATE DATABASE IF NOT EXISTS va_startup_db
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE va_startup_db;

-- Applications Table
-- Stores virtual assistant applications with portfolio and experience info
CREATE TABLE IF NOT EXISTS applications (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    
    -- Applicant name (required)
    name VARCHAR(255) NOT NULL,
    
    -- Portfolio link (GitHub, Behance, personal website, etc.)
    portfolio_link VARCHAR(500),
    
    -- Years of experience as VA
    years_experience INT UNSIGNED DEFAULT 0,
    
    -- Speedtest URL (to verify internet speed)
    speedtest_url VARCHAR(500),
    
    -- Application status: pending, reviewing, approved, rejected
    status ENUM('pending', 'reviewing', 'approved', 'rejected') DEFAULT 'pending',
    
    -- Timestamps (equivalent to PHP's date('Y-m-d H:i:s'))
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Indexes for faster queries
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    INDEX idx_years_exp (years_experience)
    
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample query to insert data (for testing)
-- Similar to PHP: mysqli_query($conn, "INSERT INTO applications...")
/*
INSERT INTO applications (name, portfolio_link, years_experience, speedtest_url, status)
VALUES 
    ('Maria Santos', 'https://github.com/mariasantos', 3, 'https://speedtest.net/result/12345', 'pending'),
    ('John Doe', 'https://portfolio.johndoe.com', 5, 'https://speedtest.net/result/67890', 'reviewing'),
    ('Anna Cruz', 'https://be.net/annacruz', 2, 'https://speedtest.net/result/11111', 'approved');
*/

-- Sample query to fetch all applications
-- Similar to PHP: $result = mysqli_query($conn, "SELECT * FROM applications")
-- Then: while($row = mysqli_fetch_assoc($result)) { echo $row['name']; }
/*
SELECT * FROM applications ORDER BY created_at DESC;
*/
