<?php
// Include required configuration and utility files
require_once '../headers.php';             // Handles CORS, content-type, etc.
require_once '../connection.php';          // Database connection
require_once '../secure_encrypt.php';      // Token encryption/decryption
require_once '../send_response.php';       // Standardized response handler

// Decode the incoming JSON payload
$data = json_decode(file_get_contents("php://input"), true);

// Extract and sanitize the token
$token = isset($data['token']) ? trim($data['token']) : null;

if (!$token) {
    sendResponse('error', 'Token is required');
    exit;
}

try {
    // Attempt to decrypt the token
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);

    // Validate decrypted token structure
    if (count($parts) < 2 || empty($parts[1])) {
        sendResponse('error', 'Invalid token structure');
        exit;
    }

    $search_data = $parts[1];

    // Verify admin access using the token's search_data
    $adminStmt = $conn->prepare("SELECT * FROM `health_admin` WHERE `username` = ?");
    $adminStmt->bind_param("s", $search_data);
    $adminStmt->execute();
    $adminResult = $adminStmt->get_result();
    $adminStmt->close();

    if ($adminResult->num_rows === 0) {
        sendResponse('error', 'Unauthorized access');
        exit;
    }

    // Fetch all users from the database
    $userStmt = $conn->prepare("SELECT * FROM `user`");
    $userStmt->execute();
    $userResult = $userStmt->get_result();

    $users = [];

    while ($user = $userResult->fetch_assoc()) {
        // For each user, fetch their reports
        $reportStmt = $conn->prepare("SELECT * FROM `report` WHERE `search_data` = ?");
        $reportStmt->bind_param("s", $user['search_data']);
        $reportStmt->execute();
        $reportResult = $reportStmt->get_result();

        $reports = [];
        while ($report = $reportResult->fetch_assoc()) {
            $reports[] = $report;
        }

        $reportStmt->close();

        // Attach reports to the user data
        $user['reports'] = $reports;
        $users[] = $user;
    }

    $userStmt->close();

    // Fetch all medicines (stock data)
    $medicineStmt = $conn->prepare("SELECT * FROM `stock`");
    $medicineStmt->execute();
    $medicineResult = $medicineStmt->get_result();

    $medicines = [];
    while ($medicine = $medicineResult->fetch_assoc()) {
        $medicines[] = $medicine;
    }

    $medicineStmt->close();

    // Send the successful response with users and medicines
    sendResponse('success', 'Report fetched successfully', [
        'users' => $users,
        'medicines' => $medicines
    ]);

} catch (Exception $e) {
    // Log full error details for internal use only
    error_log("Admin Dashboard Error [Code: {$e->getCode()}]: " . $e->getMessage());

    // Send generic error message to client
    sendResponse('error', 'An internal server error occurred');
}

// Close database connection
$conn->close();
