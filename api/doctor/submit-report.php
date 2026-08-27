<?php
// Include required configuration and utility files
require_once '../headers.php';             // Handles CORS, content-type, etc.
require_once '../connection.php';          // Database connection
require_once '../secure_encrypt.php';      // Token encryption/decryption
require_once '../send_response.php';       // Standardized response handler
require_once '../../security_helper.php';     // <--- NEW: Encryption helper file

// Configuration for Email URLs (CHANGE THESE TO YOUR ACTUAL DOMAIN)
define('BASE_URL', 'https://health.iitram.in/');

// Decode the incoming JSON payload
$data = json_decode(file_get_contents("php://input"), true);

// Extract and sanitize the token
$token = isset($data['token']) ? trim($data['token']) : null;
$studentDetails = isset($data['student']) ? $data['student'] : null;
$report = isset($data['report']) ? $data['report'] : null;

if (!$token) {
    sendResponse('error', 'Token is required');
    exit;
}

try {
    // Attempt to decrypt the token
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);

    // Validate decrypted token structure
    if (count($parts) < 2 || empty($parts[1])) {
        sendResponse('error', 'Invalid token structure');
        exit;
    }

    $admin_search_data = $parts[1];

    // Verify admin access using the token's search_data
    $adminStmt = $conn->prepare("SELECT * FROM `health_admin` WHERE `username` = ?");
    $adminStmt->bind_param("s", $admin_search_data);
    $adminStmt->execute();
    $adminResult = $adminStmt->get_result();
    $adminStmt->close();

    if ($adminResult->num_rows === 0) {
        sendResponse('error', 'Unauthorized access');
        exit;
    }

    // Extract Report Data
    $address = $report['address'];
    $bloodPressure = $report['bloodPressure'];
    $chiefComplaint = $report['chiefComplaint'];
    $familyHistory = $report['familyHistory'];
    $followUp = $report['followUp'];
    $historyOfTreatment = $report['historyOfTreatment'];
    $pulse = $report['pulse'];
    $spO2 = $report['spO2'];
    $temperature = $report['temperature'];

    // Extract Student/User Data
    $name = $studentDetails['name'];
    $dob = $studentDetails['dob'];
    $gender = $studentDetails['gender'];
    $type = $studentDetails['type'];
    $user_search_data = $studentDetails['search_data']; // Key to find user
    
    // Extract Medicines
    $externalMedicines = $report['externalMedicines'];
    $medicines = $report['medicines'];

    $medicinesList = [];
    $quantityList = [];
    $dosesList = [];

    // Process Stock Medicines
    for ($i = 0; $i < count($medicines); $i++) {
        $updateStockStmt = $conn->prepare("UPDATE `stock` SET `quantity` = `quantity` - ? WHERE `name` = ?");
        $updateStockStmt->bind_param("is", $medicines[$i]['quantity'], $medicines[$i]['name']['value']);

        $updateStockStmt->execute();
        $updateStockStmt->close();

        $medicinesList[] = $medicines[$i]['name']['value'];
        $quantityList[] = $medicines[$i]['quantity'];
        $dosesList[] = $medicines[$i]['dosage'];
    }

    // Process External Medicines
    for ($i = 0; $i < count($externalMedicines); $i++) {
        $medicinesList[] = $externalMedicines[$i]['name'];
        $quantityList[] = $externalMedicines[$i]['quantity'];
        $dosesList[] = $externalMedicines[$i]['dosage'];
    }

    $medicinesJson = json_encode($medicinesList);
    $quantitiesJson = json_encode($quantityList);
    $dosesJson = json_encode($dosesList);

    // INSERT REPORT
    $addReportStmt = $conn->prepare("INSERT INTO `report`(`id`, `search_data`, `dob`, `name`, `gender`, `type`, `medicines`, `quantity`, `dose`, `co`, `address`, `pulse`, `family_history`, `hist_of_treatment`, `follow_up`, `bp`, `temp`, `spo2`, `created_at`, `updated_at`) VALUES (null,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NOW(),NOW())");
    
    $addReportStmt->bind_param("sssssssssssssssss", $user_search_data, $dob, $name, $gender, $type, $medicinesJson, $quantitiesJson, $dosesJson, $chiefComplaint, $address, $pulse, $familyHistory, $historyOfTreatment, $followUp, $bloodPressure, $temperature, $spO2);
    
    $addReportStmt->execute();

    if ($addReportStmt->error) {
        sendResponse('error', $addReportStmt->error);
        exit;
    }

    // ---------------------------------------------------------
    // EMAIL SENDING LOGIC
    // ---------------------------------------------------------
    if ($addReportStmt->affected_rows > 0) {
        
        // 1. Get the new Report ID
        $newReportId = $conn->insert_id;

        // 2. Encrypt the Report ID using security_helper function
        // This turns "104" into something like "A8d9s7f..."
        $encryptedReportId = encrypt_id($newReportId); 

        // 3. Fetch User Email from User Table
        $emailStmt = $conn->prepare("SELECT email FROM `user` WHERE `search_data` = ?");
        $emailStmt->bind_param("s", $user_search_data);
        $emailStmt->execute();
        $emailResult = $emailStmt->get_result();
        $userEmail = null;
        
        if ($row = $emailResult->fetch_assoc()) {
            $userEmail = $row['email'];
        }
        $emailStmt->close();

        // 4. Send Email if address exists
        if ($userEmail) {
            
            // Use the ENCRYPTED ID in the URL
            $reportUrl = BASE_URL . "view_report.php?id=" . $encryptedReportId;
            $bookUrl = BASE_URL . "student/login"; 

            $subject = "Medical Report Generated - ID: #" . $newReportId;

            // HTML Email Template
            $message = "
            <html>
            <head>
                <style>
                    .container { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px; }
                    .header { background-color: #198754; color: white; padding: 15px; text-align: center; border-radius: 5px 5px 0 0; }
                    .content { padding: 20px; color: #333; line-height: 1.6; }
                    .btn { display: inline-block; padding: 10px 20px; margin: 10px 5px; color: white; text-decoration: none; border-radius: 5px; font-weight: bold; }
                    .btn-view { background-color: #0d6efd; }
                    .btn-book { background-color: #198754; }
                    .footer { margin-top: 20px; font-size: 12px; color: #777; text-align: center; border-top: 1px solid #eee; padding-top: 10px; }
                </style>
            </head>
            <body>
                <div class='container'>
                    <div class='header'>
                        <h2>Medical Report Ready</h2>
                    </div>
                    <div class='content'>
                        <p>Dear <strong>" . htmlspecialchars($name) . "</strong>,</p>
                        <p>Your medical checkup report (ID: #$newReportId) has been generated successfully.</p>
                        <p><strong>Diagnosis/Complaint:</strong> " . htmlspecialchars($chiefComplaint) . "</p>
                        <p>Please click the button below to view or download your full report:</p>
                        
                        <div style='text-align: center;'>
                            <a href='$reportUrl' class='btn btn-view' style='color:white;'>View Report</a>
                        </div>

                        <hr style='border: 0; border-top: 1px solid #eee; margin: 20px 0;'>

                        <p><strong>Need a Follow-up?</strong></p>
                        <p>If you require further consultation, please login to your account and book an appointment.</p>
                        
                        <div style='text-align: center;'>
                            <a href='$bookUrl' class='btn btn-book' style='color:white;'>Login & Book Appointment</a>
                        </div>
                    </div>
                    <div class='footer'>
                        <p>This is an automated email. Please do not reply.</p>
                        <p>Generic Clinic, 123 Health Street.</p>
                    </div>
                </div>
            </body>
            </html>
            ";

            // Headers for HTML Mail
            $headers = "MIME-Version: 1.0" . "\r\n";
            $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";

            // Send Mail
            @mail($userEmail, $subject, $message, $headers);
        }

        sendResponse('success', 'Report submitted and email sent successfully');
    }
    
    $addReportStmt->close();

} catch (Exception $e) {
    // Log full error details for internal use only
    error_log("Admin Dashboard Error [Code: {$e->getCode()}]: " . $e->getMessage());

    // Send generic error message to client
    sendResponse('error', 'An internal server error occurred');
}

// Close database connection
$conn->close();
?>