<?php
require_once 'config.php';

header('Content-Type: application/json');

if (!isset($_SESSION['is_admin']) || !$_SESSION['is_admin']) {
    echo json_encode(['success' => false, 'message' => 'Admin access required']);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT s.id, s.stageId, s.driveLink, s.submittedAt, 
               u.fullName as userName, u.email as userEmail 
        FROM submissions s 
        JOIN users u ON s.userId = u.id 
        ORDER BY s.submittedAt DESC
    ");
    $stmt->execute();
    $submissions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'submissions' => $submissions]);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error fetching submissions']);
}
?>
