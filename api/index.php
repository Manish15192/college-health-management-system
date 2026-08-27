<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

// Database connection
$host = 'localhost';
$username = 'health';
$password = 'hEalth##!2024Iit';
$database = 'health';

$conn = new mysqli($host, $username, $password, $database);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// // Sample values to insert
// $id = null; // Assuming AUTO_INCREMENT
// $name = 'Ruchi Panchal';
// $username = 'ruchipanchal@iitram.ac.in';
// $password = 'Health@ruchi18'; // Storing as plain text (not secure!)
// $otp = '0';

// // Create SQL query
// $sql = "INSERT INTO health_admin (id, name, username, password, otp)
//         VALUES (?, ?, ?, ?, ?)";

// // Prepare and bind
// $stmt = $conn->prepare($sql);
// $stmt->bind_param("issss", $id, $name, $username, $password, $otp);

// // Execute
// if ($stmt->execute()) {
//     echo "New admin inserted successfully.";
// } else {
//     echo "Error: " . $stmt->error;
// }

// Close connections
$stmt->close();
$conn->close();
?>
