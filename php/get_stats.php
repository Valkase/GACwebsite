<?php
require_once 'config.php';

header('Content-Type: application/json');

if (!isset($_SESSION['is_admin']) || !$_SESSION['is_admin']) {
    echo json_encode(['success' => false, 'message' => 'Admin access required']);
    exit;
}

try {
    // Get total participants
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM users WHERE isAdmin = 0");
    $stmt->execute();
    $totalParticipants = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
    
    // Get total submissions
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM submissions");
    $stmt->execute();
    $totalSubmissions = $stmt->fetch(PDO::FETCH_ASSOC)['count'];
    
    // Calculate average score (simplified)
    $avgScore = $totalParticipants > 0 ? round(($totalSubmissions / $totalParticipants) * 15) : 0;
    
    echo json_encode([
        'success' => true,
        'stats' => [
            'totalParticipants' => $totalParticipants,
            'totalSubmissions' => $totalSubmissions,
            'avgScore' => $avgScore
        ]
    ]);
} catch(PDOException $e) {
    echo json_encode(['success' => false, 'message' => 'Error fetching stats']);
}
?>
