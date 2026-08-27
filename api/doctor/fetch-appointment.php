<?php
require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

$data = json_decode(file_get_contents("php://input"), true);
$token = isset($data['token']) ? trim($data['token']) : null;

if (!$token) {
    sendResponse('error', 'Token is required');
    exit;
}

try {
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);
    if (count($parts) < 2 || empty($parts[1])) {
        sendResponse('error', 'Invalid token structure');
        exit;
    }

    $search_data = $parts[1];

    // Fetch Appointments
    $stmt = $conn->prepare("SELECT a.*, u.name FROM appointments a LEFT JOIN user u ON a.search_data = u.search_data WHERE appointment_date >= CURRENT_DATE");
    $stmt->execute();
    $result = $stmt->get_result();
    $data = [];
    if ($result->num_rows > 0) {
        while ($row = $result->fetch_assoc()) {
            $data[] = $row;
        }
        sendResponse('success', 'Fetched successfully', $data);
    } else {
        sendResponse('success', 'No Appointments',[]);
        exit;
    }


    $stmt->close();
} catch (Exception $e) {
    // More detailed logging for internal diagnostics
    error_log("Admin Dashboard Error [{$e->getCode()}]: " . $e->getMessage());
    sendResponse('error', 'An internal server error occurred');
}

$conn->close();
