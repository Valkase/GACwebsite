<?php
require_once 'config.php';

header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not authenticated']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'Invalid request method']);
    exit;
}

$userId = $_SESSION['user_id'];
$stageId = intval($_POST['stageId'] ?? 0);
$driveLink = trim($_POST['driveLink'] ?? '');

if ($stageId < 1 || $stageId > 5 || empty($driveLink)) {
    echo json_encode(['success' => false, 'message' => 'Invalid stage ID or drive link']);
    exit;
}

// Validate Google Drive link
if (!preg_match('/^https:\/\/drive\.google\.com\/(file\/d\/|open\?id=|drive\/folders\/)/', $driveLink)) {
    echo json_encode(['success' => false, 'message' => 'Invalid Google Drive link']);
    exit;
}

// Insert or update submission
try {
    $stmt = $pdo->prepare("INSERT INTO submissions (userId, stageId, driveLink, submittedAt) VALUES (?, ?, ?, NOW()) ON DUPLICATE KEY UPDATE driveLink = VALUES(driveLink), submittedAt = NOW()");
    $stmt->execute([$userId, $stageId, $driveLink]);
    
    echo json_encode(['success' => true, 'message' => 'Submission successful']);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Submission failed']);
}
?>
