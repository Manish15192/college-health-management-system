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
    $stmt = $conn->prepare("SELECT * FROM report WHERE search_data = ?");
    $stmt->bind_param("s", $search_data);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows <=0) {
        sendResponse('success', 'No report found.', []);
    }

    $reports = [];
    while ($row = $result->fetch_assoc()) {
        $singleReport = [
            'id' => $row['id'],
            'date' => $date = (new DateTime($row['created_at']))->format('Y-m-d'),
            'report' => $row['co'],
        ];
        $reports[] = $singleReport;
    }
    sendResponse('success', 'Fetched successfully', $reports);
    $stmt->close();
} catch (Exception $e) {
    error_log("Data fetch error: " . $e->getMessage());
    sendResponse('error', 'An internal server error occurred');
}

$conn->close();
