<?php
include '../headers.php';
include '../connection.php';
include '../secure_encrypt.php';



// Get POST data
$data = json_decode(file_get_contents("php://input"), true);
$enrollment = isset($data['enrollment']) ? trim($data['enrollment']) : '';
$otp = isset($data['otp']) ? trim($data['otp']) : '';

if (empty($enrollment)||empty($otp)) {
    echo json_encode(['status' => 'error', 'message' => 'Enrollment number and OTP is required']);
    exit();
}

// Prepare and execute query
$stmt = $conn->prepare("SELECT * FROM user WHERE search_data = ? AND otp = ?");
$stmt->bind_param("si", $enrollment, $otp);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    echo json_encode(['status' => 'success', 'message' => 'OTP verification successful']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'Invalid OTP']);
}

$stmt->close();
$conn->close();
