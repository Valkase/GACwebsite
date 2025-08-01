-- Create database
CREATE DATABASE IF NOT EXISTS gac_competition;
USE gac_competition;

-- Create users table
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullName VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    gradeLevel VARCHAR(50) NOT NULL,
    schoolName VARCHAR(255) NOT NULL,
    country VARCHAR(100) NOT NULL,
    birthday DATE NOT NULL,
    isAdmin BOOLEAN DEFAULT FALSE,
    totalPoints INT DEFAULT 0,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create submissions table
CREATE TABLE submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT NOT NULL,
    stageId INT NOT NULL,
    driveLink TEXT NOT NULL,
    grade INT DEFAULT NULL,
    submittedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_stage (userId, stageId)
);

-- Insert admin user
INSERT INTO users (fullName, email, password, gradeLevel, schoolName, country, birthday, isAdmin) 
VALUES ('Admin', 'admin@gac.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'Admin', 'GAC', 'Global', '1990-01-01', TRUE);
-- Password is: admin123
