<?php
require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

$data = json_decode(file_get_contents("php://input"), true);
$token = isset($data['token']) ? trim($data['token']) : null;
$id = isset($data['appointment_id']) ? (int)trim($data['appointment_id']) : null;

if (!$token) {
    sendResponse('error', 'Token is required');
    exit;
}

if (!$id || $id <= 0) {
    sendResponse('error', 'Invalid appointment ID');
    exit;
}

try {
    // Decrypt token
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);
    if (count($parts) < 2 || empty($parts[1])) {
        sendResponse('error', 'Invalid token structure');
        exit;
    }

    $search_data = $parts[1];

    // ✅ Check if appointment exists
    $checkStmt = $conn->prepare("SELECT id FROM appointments WHERE id = ?");
    $checkStmt->bind_param("i", $id);
    $checkStmt->execute();
    $result = $checkStmt->get_result();

    if ($result->num_rows === 0) {
        sendResponse('error', 'Appointment not found');
        exit;
    }

    // ✅ Update appointment status and updated_at
    $stmt = $conn->prepare("UPDATE `appointments` SET `status`='Confirmed', `updated_at`=NOW() WHERE `id` = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();

    if ($stmt->affected_rows > 0) {
        // ✅ Fetch all upcoming appointments
        $apptStmt = $conn->prepare("
            SELECT a.*, u.name 
            FROM appointments a 
            LEFT JOIN user u ON a.search_data = u.search_data 
            WHERE appointment_date >= CURRENT_DATE
        ");
        $apptStmt->execute();
        $apptResult = $apptStmt->get_result();

        $data = [];
        while ($row = $apptResult->fetch_assoc()) {
            $data[] = $row;
        }

        sendResponse('success', 'Appointment confirmed successfully', $data);
    } else {
        sendResponse('error', 'No changes made. Appointment may already be confirmed.');
    }

    $stmt->close();
    $checkStmt->close();
} catch (Exception $e) {
    error_log("Admin Dashboard Error [{$e->getCode()}]: " . $e->getMessage());
    sendResponse('error', 'An internal server error occurred');
}

$conn->close();
