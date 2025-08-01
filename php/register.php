<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

$fullName = trim($_POST['fullName'] ?? '');
$email = trim($_POST['email'] ?? '');
$password = $_POST['password'] ?? '';
$gradeLevel = $_POST['gradeLevel'] ?? '';
$schoolName = trim($_POST['schoolName'] ?? '');
$country = trim($_POST['country'] ?? '');
$birthday = $_POST['birthday'] ?? '';

// Validate required fields
if (empty($fullName) || empty($email) || empty($password) || empty($gradeLevel) || empty($schoolName) || empty($country) || empty($birthday)) {
    echo json_encode(['success' => false, 'message' => 'All fields are required']);
    exit;
}

// Validate email
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Invalid email format']);
    exit;
}

// Check if email already exists
try {
    $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$email]);
    if ($stmt->fetch()) {
        echo json_encode(['success' => false, 'message' => 'Email already registered']);
        exit;
    }
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Database error']);
    exit;
}

// Hash password
$hashedPassword = password_hash($password, PASSWORD_DEFAULT);

// Insert user
try {
    $stmt = $pdo->prepare("INSERT INTO users (fullName, email, password, gradeLevel, schoolName, country, birthday, createdAt) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())");
    $stmt->execute([$fullName, $email, $hashedPassword, $gradeLevel, $schoolName, $country, $birthday]);
    
    echo json_encode(['success' => true, 'message' => 'Registration successful']);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Registration failed']);
}
?>
