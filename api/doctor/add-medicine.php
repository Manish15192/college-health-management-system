<?php
require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

// Parse and sanitize input
$data = json_decode(file_get_contents("php://input"), true);
$token = isset($data['token']) ? trim($data['token']) : null;
$name = isset($data['name']) ? trim($data['name']) : null;
$stock = isset($data['stock']) ? intval($data['stock']) : null;

// Validate input
if (!$token || !$name || !$stock) {
    http_response_code(400); // Bad Request
    sendResponse('error', 'Token, name, and stock are required');
    exit;
}

try {
    // Decrypt and validate token
    $decryptedToken = decrypt($token);
    $tokenParts = explode('#', $decryptedToken);

    if (count($tokenParts) < 2 || empty($tokenParts[1])) {
        http_response_code(401); // Unauthorized
        sendResponse('error', 'Invalid token structure');
        exit;
    }

    // Example: Could validate user here using $tokenParts[1]
    $userIdentifier = $tokenParts[1];

    // Prepare and execute DELETE query
    $deleteStmt = $conn->prepare("INSERT INTO `stock`(`id`, `name`, `quantity`, `created_at`, `updated_at`) VALUES (null,?,?,null,null)");
    if (!$deleteStmt) {
        throw new Exception('Failed to prepare delete statement');
    }
    $deleteStmt->bind_param("si", $name, $stock);
    $deleteStmt->execute();

    if ($deleteStmt->affected_rows > 0) {
        // Fetch updated stock list
        $fetchStmt = $conn->prepare("SELECT * FROM `stock`");
        if (!$fetchStmt) {
            throw new Exception('Failed to prepare fetch statement');
        }

        $fetchStmt->execute();
        $result = $fetchStmt->get_result();

        $stockData = [];
        while ($row = $result->fetch_assoc()) {
            $stockData[] = $row;
        }

        http_response_code(200);
        sendResponse('success', 'Medicine added successfully', $stockData);
        $fetchStmt->close();
    } else {
        http_response_code(404); // Not Found or No Change
        sendResponse('error', 'Medicine not added');
    }

    $deleteStmt->close();

} catch (Exception $e) {
    error_log("Stock Deletion Error [{$e->getCode()}]: " . $e->getMessage());
    http_response_code(500); // Internal Server Error
    sendResponse('error', 'An internal server error occurred');
} finally {
    $conn->close();
}
