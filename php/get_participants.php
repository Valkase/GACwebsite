<?php
require_once 'config.php';

header('Content-Type: application/json');

if (!isset($_SESSION['is_admin']) || !$_SESSION['is_admin']) {
    echo json_encode(['success' => false, 'message' => 'Admin access required']);
    exit;
}

try {
    $stmt = $pdo->prepare("SELECT id, fullName, email, gradeLevel, schoolName, country, createdAt FROM users WHERE isAdmin = 0 ORDER BY createdAt DESC");
    $stmt->execute();
    $participants = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'participants' => $participants]);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error fetching participants']);
}
?>
