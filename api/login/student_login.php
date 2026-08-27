<?php
include '../headers.php';
include '../connection.php';
include '../secure_encrypt.php';



// Get POST data
$data = json_decode(file_get_contents("php://input"), true);
$email = isset($data['email']) ? trim($data['email']) : '';
$password = isset($data['password']) ? $data['password'] : '';

if (empty($email) || empty($password)) {
    echo json_encode(['status' => 'error', 'message' => 'Email and password are required']);
    exit();
}

// Prepare and execute query
$stmt = $conn->prepare("SELECT * FROM user WHERE search_data = ?");
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();
    $encriptedSearch_data = encrypt("user#".$user['search_data']);
    if (rtrim($user['password'])==$password) {
        echo json_encode([
            'status' => 'success',
            'message' => 'Login successful',
            'data' => [
                'user' => $encriptedSearch_data,
            ]
        ]);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Invalid password', 'data' => $user]);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'No user found with this enrollment number']);
}

$stmt->close();
$conn->close();
?>
