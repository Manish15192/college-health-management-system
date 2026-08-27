<?php
include 'headers.php';
include 'connection.php';
include 'send_response.php';

header('Content-Type: application/json');

$sql = "SELECT 
            id,
            name,
            gender,
            dob,
            email,
            type,
            search_data,
            is_active,
            photo
        FROM user";

$result = mysqli_query($conn, $sql);

if (!$result) {
    sendResponse(false, "Failed to fetch users", mysqli_error($conn));
}

$users = [];

while ($row = mysqli_fetch_assoc($result)) {
    $users[] = $row;
}

if (count($users) > 0) {
    sendResponse(true, "Users fetched successfully", $users);
} else {
    sendResponse(false, "No users found");
}

mysqli_close($conn);
?>