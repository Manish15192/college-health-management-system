<?php
include '../headers.php';
include '../connection.php';
include '../secure_encrypt.php';



// Get POST data
$data = json_decode(file_get_contents("php://input"), true);
$enrollment = isset($data['enrollment']) ? trim($data['enrollment']) : '';

if (empty($enrollment)) {
    echo json_encode(['status' => 'error', 'message' => 'Enrollment number is required']);
    exit();
}

// Prepare and execute query
$stmt = $conn->prepare("SELECT * FROM user WHERE search_data = ?");
$stmt->bind_param("s", $enrollment);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 1) {
    $user = $result->fetch_assoc();
    $to = $user['email'];
    $otp = rand(100000, 999999);
    $subject = "OTP for password reset from IITRAM Health Care";
    $message = '<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Password Reset OTP</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f6f9f6;
      color: #333333;
      margin: 0;
      padding: 0;
    }
    .email-container {
      max-width: 600px;
      margin: 40px auto;
      background-color: #ffffff;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 30px;
    }
    .header {
      text-align: center;
      color: #2e7d32;
    }
    .otp-box {
      text-align: center;
      margin: 30px 0;
    }
    .otp-code {
      display: inline-block;
      font-size: 32px;
      font-weight: bold;
      background-color: #e8f5e9;
      color: #2e7d32;
      padding: 15px 30px;
      border-radius: 6px;
      letter-spacing: 6px;
    }
    .message {
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 20px;
    }
    .footer {
      font-size: 13px;
      color: #777777;
      text-align: center;
      margin-top: 40px;
    }
  </style>
</head>
<body>
  <div class="email-container">
    <h2 class="header">IITRAM Health Care</h2>

    <p class="message">
      You recently requested to reset your password. Please use the following OTP to proceed. This code is valid for the next 10 minutes.
    </p>

    <div class="otp-box">
      <div class="otp-code">' . $otp . '</div>
    </div>

    <p class="message">
      If you did not request a password reset, please ignore this email or contact our support team.
    </p>

    <div class="footer">
      &copy; 2025 IITRAM Health Care. All rights reserved.<br>
      This is an automated message — please do not reply directly to this email.
    </div>
  </div>
</body>
</html>
';

    // Set content-type header for sending HTML email
    $headers = "MIME-Version: 1.0" . "\r\n";
    $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";

    // Send email
    //mail($to, $subject, $message, $headers)
    if (mail($to, $subject, $message, $headers)) {
        $stmt = $conn->prepare("UPDATE user SET otp = ? WHERE search_data = ?");
        $stmt->bind_param("is", $otp, $enrollment);
        $stmt->execute();
        echo json_encode(['status' => 'success', 'message' => 'OTP sent successfully']);
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Failed to send OTP']);
    }
} else {
    echo json_encode(['status' => 'error', 'message' => 'No user found with this enrollment number']);
}

$stmt->close();
$conn->close();
