<?php
require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

// Parse and sanitize input
$data = json_decode(file_get_contents("php://input"), true);
$token = isset($data['token']) ? trim($data['token']) : null;
$id = isset($data['medicine_id']) ? intval($data['medicine_id']) : null;
$quantity = isset($data['quantity']) ? intval($data['quantity']) : null;

// Validate input
if (!$token || !$id || $quantity === null) {
    http_response_code(400); // Bad Request
    sendResponse('error', 'Token, ID, and quantity are required');
    exit;
}

try {
    // Decrypt and validate token
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);
    if (count($parts) < 2 || empty($parts[1])) {
        http_response_code(401); // Unauthorized
        sendResponse('error', 'Invalid token structure');
        exit;
    }

    $search_data = $parts[1]; // not used here but kept for further validation if needed

    // Prepare and execute update query
    $updateStmt = $conn->prepare("UPDATE `stock` SET `quantity` = ? WHERE `id` = ?");
    if (!$updateStmt) {
        throw new Exception('Failed to prepare statement');
    }
    $updateStmt->bind_param("ii", $quantity, $id);
    $updateStmt->execute();

    if ($updateStmt->affected_rows > 0) {
        // Fetch updated stock list
        $fetchStmt = $conn->prepare("SELECT * FROM stock");
        $fetchStmt->execute();
        $result = $fetchStmt->get_result();

        $stockData = [];
        while ($row = $result->fetch_assoc()) {
            $stockData[] = $row;
        }

        http_response_code(200);
        sendResponse('success', 'Stock updated successfully', $stockData);
    } else {
        http_response_code(404); // Not Found or No Change
        sendResponse('error', 'No stock record updated');
    }

    // Close statements
    $updateStmt->close();
    if (isset($fetchStmt)) $fetchStmt->close();

} catch (Exception $e) {
    error_log("Stock Update Error [{$e->getCode()}]: " . $e->getMessage());
    http_response_code(500); // Internal Server Error
    sendResponse('error', 'An internal server error occurred');
} finally {
    $conn->close();
}
