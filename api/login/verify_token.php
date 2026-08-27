<?php
include '../headers.php';
include '../connection.php';
include '../secure_encrypt.php';

// Get POST data
$data = json_decode(file_get_contents("php://input"), true);
$token = isset($data['token']) ? trim($data['token']) : '';


if (empty($token)) {
    echo json_encode(['status' => 'error', 'message' => 'Token is required']);
    exit();
}
$token = decrypt($token);
$parts = explode("#", $token);


if ($parts[0] == 'user') {

    $stmt = $conn->prepare("SELECT * FROM user WHERE search_data = ?");
    $stmt->bind_param("s", $parts[1]);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    if ($result->num_rows === 0) {
        echo json_encode([
            'status' => 'error',
            'message' => 'Token is invalid',
        ]);
        exit();
    } else {
        echo json_encode([
            'status' => 'success',
            'message' => 'Token is valid',
            'data' => [
                'user' => $parts[1],
                'type' => $parts[0],
                'role' => $row['type'],
                'name' => $row['name'],
                'enrollment' => $row['search_data'],
                'email' => $row['email'],
                'photo' => $row['photo'],
            ]
        ]);
    }
} elseif ($parts[0] == 'admin') {
    $stmt = $conn->prepare("SELECT * FROM health_admin WHERE username = ?");
    $stmt->bind_param("s", $parts[1]);
    $stmt->execute();
    $result = $stmt->get_result();
    $row = $result->fetch_assoc();
    if ($result->num_rows === 0) {
        echo json_encode([
            'status' => 'error',
            'message' => 'Token is invalid',
        ]);
        exit();
    } else {
        echo json_encode([
            'status' => 'success',
            'message' => 'Token is valid',
            'data' => [
                'user' => $parts[1],
                'type' => $parts[0],
            ]
        ]);
    }
}





$conn->close();
