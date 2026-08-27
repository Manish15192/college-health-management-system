<?php

declare(strict_types=1);

require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

// Set appropriate response headers
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);

// Validate token
$token = isset($data['token']) ? trim($data['token']) : '';
if (empty($token)) {
    sendResponse('error', 'Token is required');
    exit();
}

try {
    // Decrypt token
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);

    if (count($parts) !== 2) {
        sendResponse('error', 'Token format is invalid');
        exit();
    }


    $type = $parts[0];
    $username = $parts[1];

    // Query user data
    $stmt = $conn->prepare("SELECT `name` FROM health_admin WHERE username = ?");
    $stmt->bind_param("s", $username);

    if (!$stmt) {
        sendResponse('error', 'Database error');
        exit();
    }

    $stmt->bind_param("s", $username);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result === false || $result->num_rows === 0) {
        sendResponse('error', 'Token is invalid');
    }

    $row = $result->fetch_assoc();

    $data = [
        'user' => $username,
        'type' => $type,
        'name' => $row['name']
    ];

    sendResponse('success', 'Token is valid', $data);
} catch (Exception $e) {
    sendResponse('error', $e->getMessage());
} 
