<?php

use function PHPSTORM_META\type;

require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

// Decode and validate input
$data = json_decode(file_get_contents("php://input"), true);
$id = isset($data['id']) ? trim($data['id']) : null;

if (!$id) {
    sendResponse('error', 'ID is required');
}
function calculateAge($birthDate)
{
    // $birthDate should be in 'dd-mm-yyyy' format
    $birthDateObj = DateTime::createFromFormat('d-m-Y', $birthDate);
    if (!$birthDateObj) {
        return "Invalid date format. Please use 'dd-mm-yyyy'.";
    }

    $today = new DateTime('now');
    $age = $today->diff($birthDateObj)->y;
    return $age;
}
try {


    // Fetch Report
    $stmt = $conn->prepare("SELECT * FROM report WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows !== 1) {
        sendResponse('error', 'No report found.');
    }
    $row = $result->fetch_assoc();
    $search_data = $row['search_data'];

    $userstmt = $conn->prepare("SELECT * FROM user WHERE search_data=?");
    $userstmt->bind_param("s", $search_data);
    $userstmt->execute();
    $userresult = $userstmt->get_result();

    if ($userresult->num_rows !== 1) {
        sendResponse('error', 'No user found.');
    }

    $rowUser = $userresult->fetch_assoc();

    $data = [
        "id" => $row['id'],
        "name" => $row['name'],
        "age" => calculateAge($row['dob']),
        "gender" => $row['gender'],
        "date" => date("Y-m-d", strtotime($row['created_at'])),
        "diagnosis" => $row['co'],
        "family_history" => $row['family_history'],
        "hist_of_treatment" => $row['hist_of_treatment'],
        "follow_up" => $row['follow_up'],
        "pulse" => $row['pulse'],
        "bp" => $row['bp'],
        "temp" => $row['temp'],
        "spo2" => $row['spo2'],
        "address" => $row['address'],
        "search_data" => $row['search_data'],
        "type" => $row['type'],
        "image" => $rowUser['photo'],
        "employee_id" => $rowUser['employee_id'],
        "prescription" => []
    ];


    $medicines = json_decode($row['medicines'],true);
    $quantities = json_decode($row['quantity'],true);
    $doses = json_decode($row['dose'],true);

    $prescription = [];

    for ($i = 0; $i < count($medicines); $i++) {
        $prescription[] = [
            "name" => $medicines[$i],
            "dose" => $doses[$i],
            "quantity" => $quantities[$i]
        ];
    }

    $data['prescription'] = $prescription;

    
    sendResponse('success', 'Fetched successfully',$data);
    $stmt->close();
} catch (Exception $e) {
    error_log("Data fetch error: " . $e->getMessage());
    sendResponse('error', 'An internal server error occurred');
}

$conn->close();
