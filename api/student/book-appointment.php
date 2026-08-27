<?php
require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

// Read and decode POST data
$data = json_decode(file_get_contents("php://input"), true);

// Validate input fields
$token = isset($data['token']) ? trim($data['token']) : null;
$reason = isset($data['reason']) ? trim($data['reason']) : null;
$date = isset($data['date']) ? trim($data['date']) : null;
$time = isset($data['time']) ? trim($data['time']) : null;

if (!$token) sendResponse('error', 'Token is required', null);
if (!$reason) sendResponse('error', 'Reason is required', null);
if (!$date || !$time) sendResponse('error', 'Date and time are required', null);

// Validate date format
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
    sendResponse('error', 'Invalid date format. Use YYYY-MM-DD', null);
}

// Convert and validate time (12-hour to 24-hour format)
$datetimeObj = DateTime::createFromFormat('h:i A', $time);
if (!$datetimeObj) {
    sendResponse('error', 'Invalid time format. Use HH:MM AM/PM', null);
}
$time = $datetimeObj->format('H:i:s'); // Now in 24-hour format with seconds

try {
    // Decrypt and validate token
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);
    if (count($parts) < 2) {
        sendResponse('error', 'Invalid token structure', null);
    }
    $search_data = $parts[1];

    // Check for existing appointment
    $checkStmt = $conn->prepare("SELECT 1 FROM appointments WHERE appointment_date = ? AND appointment_time = ?");
    $checkStmt->bind_param("ss", $date, $time);
    $checkStmt->execute();
    $checkStmt->store_result();

    if ($checkStmt->num_rows > 0) {
        $checkStmt->close();
        sendResponse('error', 'Appointment already exists at this date and time', null);
    }
    $checkStmt->close();

    // Insert new appointment
    $status = 'Pending';
    $insertStmt = $conn->prepare("INSERT INTO appointments (search_data, appointment_date, appointment_time, reason, status) VALUES (?, ?, ?, ?, ?)");
    $insertStmt->bind_param("sssss", $search_data, $date, $time, $reason, $status);
    $insertStmt->execute();

    if ($insertStmt->affected_rows > 0) {
        sendResponse('success', 'Appointment booked successfully', null);
    } else {
        sendResponse('error', 'Failed to book appointment', null);
    }

    $insertStmt->close();

} catch (Exception $e) {
    error_log("Appointment Booking Error: " . $e->getMessage());
    sendResponse('error', 'An internal error occurred', null);
}

$conn->close();
?>
