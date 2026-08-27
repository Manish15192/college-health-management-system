<?php
include '../headers.php';
include '../connection.php';
include '../secure_encrypt.php';



// Get POST data
$data = json_decode(file_get_contents("php://input"), true);
$enrollment = isset($data['enrollment']) ? trim($data['enrollment']) : '';
$password = isset($data['password']) ? $data['password'] : '';

if (empty($enrollment)||empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Enrollment number and Password is required']);
    exit();
}

// Prepare and execute query
$stmt = $conn->prepare("SELECT * FROM user WHERE search_data = ? ");
$stmt->bind_param("s", $enrollment);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();
    $stmt = $conn->prepare("UPDATE user SET password = ? WHERE search_data = ?");
    $stmt->bind_param("ss", $password, $enrollment);
    $stmt->execute();
    echo json_encode(['status' => 'success', 'message' => 'Password updated successfully']);
} else {
    echo json_encode(['status' => 'error', 'message' => 'No user found with this enrollment number']);
}

$stmt->close();
$conn->close();
