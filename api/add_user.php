<?php

include 'headers.php';
include 'connection.php';
include 'send_response.php';

header('Content-Type: application/json');

// Get POST JSON data
$data = json_decode(file_get_contents("php://input"), true);

// Check required fields
if (
    !isset($data['name']) ||
    !isset($data['email']) ||
    !isset($data['gender']) ||
    !isset($data['dob']) ||
    !isset($data['type'])
) {
    sendResponse(false, "Missing required fields");
}

// Get values
$name = mysqli_real_escape_string($conn, $data['name']);
$email = mysqli_real_escape_string($conn, $data['email']);
$gender = mysqli_real_escape_string($conn, $data['gender']);
$dob = mysqli_real_escape_string($conn, $data['dob']);
$type = mysqli_real_escape_string($conn, $data['type']);

$search_data = "";

// Set search_data based on type
if ($type == "student") {

    if (!isset($data['enrollment_number'])) {
        sendResponse(false, "Enrollment number is required");
    }

    $search_data = mysqli_real_escape_string($conn, $data['enrollment_number']);

} elseif ($type == "staff") {

    if (!isset($data['mobile_number'])) {
        sendResponse(false, "Mobile number is required");
    }

    $search_data = mysqli_real_escape_string($conn, $data['mobile_number']);

} elseif ($type == "Faculty") {

    $search_data = $email;

} else {

    sendResponse(false, "Invalid user type");
}

// Check if email already exists
$checkEmail = mysqli_query($conn, "SELECT id FROM user WHERE email='$email'");

if (mysqli_num_rows($checkEmail) > 0) {
    sendResponse(false, "Email already exists");
}

// Default values
$password = "";
$otp = "";
$is_active = 1;
$photo = "";

$current_time = date("Y-m-d H:i:s");

// Insert query
$sql = "INSERT INTO user (
            name,
            gender,
            dob,
            email,
            password,
            otp,
            type,
            search_data,
            is_active,
            photo,
            created_at,
            updated_at
        ) VALUES (
            '$name',
            '$gender',
            '$dob',
            '$email',
            '$password',
            '$otp',
            '$type',
            '$search_data',
            '$is_active',
            '$photo',
            '$current_time',
            '$current_time'
        )";

$result = mysqli_query($conn, $sql);

if ($result) {

    $insert_id = mysqli_insert_id($conn);

    sendResponse(true, "User added successfully", [
        "id" => $insert_id,
        "name" => $name,
        "email" => $email,
        "type" => $type,
        "search_data" => $search_data
    ]);

} else {

    sendResponse(false, "Failed to add user", mysqli_error($conn));

}

mysqli_close($conn);

?>