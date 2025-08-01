<?php
require_once 'config.php';

header('Content-Type: application/json');

if (!isset($_SESSION['user_id']) || !$_SESSION['is_admin']) {
    echo json_encode(['success' => false, 'isAdmin' => false]);
    exit;
}

echo json_encode(['success' => true, 'isAdmin' => true]);
?>
