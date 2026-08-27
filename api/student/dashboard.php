<?php
require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

// Decode and validate input
$data = json_decode(file_get_contents("php://input"), true);
$token = isset($data['token']) ? trim($data['token']) : null;

if (!$token) {
    sendResponse('error', 'Token is required');
}

try {
    // Decrypt token and validate structure
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);
    if (count($parts) < 2) {
        sendResponse('error', 'Invalid token structure');
    }
    $search_data = $parts[1];

    // Fetch user
    $stmt = $conn->prepare("SELECT name FROM user WHERE search_data = ?");
    $stmt->bind_param("s", $search_data);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows !== 1) {
        sendResponse('error', 'No user found with this token');
    }

    $user = $result->fetch_assoc();
    $stmt->close();

    // Fetch appointments
    $appointments = [];
    $apptStmt = $conn->prepare("SELECT * FROM appointments WHERE search_data = ?");
    $apptStmt->bind_param("s", $search_data);
    $apptStmt->execute();
    $apptResult = $apptStmt->get_result();
    while ($row = $apptResult->fetch_assoc()) {
        $appointments[] = $row;
    }
    $apptStmt->close();

    // Fetch reports
    $reports = [];
    $reportStmt = $conn->prepare("SELECT * FROM report WHERE search_data = ?");
    $reportStmt->bind_param("s", $search_data);
    $reportStmt->execute();
    $reportResult = $reportStmt->get_result();
    while ($row = $reportResult->fetch_assoc()) {
        $reports[] = $row;
    }
    $reportStmt->close();

    // Send structured response
    sendResponse('success', 'Fetched successfully', [
        'user' => [
            'name' => $user['name'],
        ],
        'appointments' => $appointments,
        'reports' => $reports
    ]);

} catch (Exception $e) {
    error_log("Data fetch error: " . $e->getMessage());
    sendResponse('error', 'An internal server error occurred');
}

$conn->close();
