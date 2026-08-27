<?php

include("../headers.php");
include("../connection.php");
include("../send_response.php");

header("Content-Type: application/json");

// Get JSON body
$data = json_decode(file_get_contents("php://input"), true);

// Check student object
if (!isset($data['student'])) {
    sendResponse(false, "Student data is required");
}

$student = $data['student'];

// Check ID
if (!isset($student['id']) || empty($student['id'])) {
    sendResponse(false, "User ID is required");
}

// Get data
$id                    = mysqli_real_escape_string($conn, $student['id']);
$name                  = mysqli_real_escape_string($conn, $student['name']);
$gender                = mysqli_real_escape_string($conn, $student['gender']);
$dob                   = mysqli_real_escape_string($conn, $student['dob']);
$contact_number        = mysqli_real_escape_string($conn, $student['contact_number']);
$blood_group           = mysqli_real_escape_string($conn, $student['blood_group']);
$height                = mysqli_real_escape_string($conn, $student['height']);
$weight                = mysqli_real_escape_string($conn, $student['weight']);
$allergy               = mysqli_real_escape_string($conn, $student['allergy']);
$disease_history       = mysqli_real_escape_string($conn, $student['disease_history']);
$which_disease         = mysqli_real_escape_string($conn, $student['which_disease']);
$disease_medicines     = mysqli_real_escape_string($conn, $student['disease_medicines']);
$eye_checkup_done      = mysqli_real_escape_string($conn, $student['eye_checkup_done']);
$eye_checkup_outcome   = mysqli_real_escape_string($conn, $student['eye_checkup_outcome']);
$other_condition       = mysqli_real_escape_string($conn, $student['other_condition']);

// Safely handle employee_id (it may not be set if the user is a standard student)
$employee_id           = isset($student['employee_id']) ? mysqli_real_escape_string($conn, $student['employee_id']) : '';

// Update query
$sql = "UPDATE user SET
            name = '$name',
            employee_id = '$employee_id',
            gender = '$gender',
            dob = '$dob',
            contact_number = '$contact_number',
            blood_group = '$blood_group',
            height = '$height',
            weight = '$weight',
            allergy = '$allergy',
            disease_history = '$disease_history',
            which_disease = '$which_disease',
            disease_medicines = '$disease_medicines',
            eye_checkup_done = '$eye_checkup_done',
            eye_checkup_outcome = '$eye_checkup_outcome',
            other_condition = '$other_condition',
            updated_at = NOW()
        WHERE id = '$id'";

// Execute query
if (mysqli_query($conn, $sql)) {

    if (mysqli_affected_rows($conn) > 0) {
        sendResponse(true, "User data updated successfully");
    } else {
        $check = mysqli_query($conn, "SELECT id FROM user WHERE id='$id'");

        if (mysqli_num_rows($check) > 0) {
            sendResponse(true, "No changes made. Data already updated.");
        } else {
            sendResponse(false, "User not found");
        }
    }

} else {
    sendResponse(false, mysqli_error($conn));
}

mysqli_close($conn);

?>