<?php
require_once 'config.php';

header('Content-Type: application/json');

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Not authenticated']);
    exit;
}

$userId = $_SESSION['user_id'];

try {
    // Get user submissions
    $stmt = $pdo->prepare("SELECT stageId, driveLink, submittedAt FROM submissions WHERE userId = ?");
    $stmt->execute([$userId]);
    $submissions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Calculate stats
    $completedStages = count($submissions);
    $totalPoints = $completedStages * 15; // Simple calculation
    
    echo json_encode([
        'success' => true,
        'submissions' => $submissions,
        'stats' => [
            'totalPoints' => $totalPoints,
            'completedStages' => $completedStages
        ]
    ]);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error fetching data']);
}
?>
