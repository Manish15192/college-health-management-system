<?php
require_once '../headers.php';
require_once '../connection.php';
require_once '../secure_encrypt.php';
require_once '../send_response.php';

$data = json_decode(file_get_contents("php://input"), true);
$token = isset($data['token']) ? trim($data['token']) : null;

if (!$token) {
    sendResponse('error', 'Token is required');
    exit;
}

try {
    $decryptedToken = decrypt($token);
    $parts = explode('#', $decryptedToken);
    if (count($parts) < 2 || empty($parts[1])) {
        sendResponse('error', 'Invalid token structure');
        exit;
    }

    $search_data = $parts[1];

    // Fetch admin name
    $stmt = $conn->prepare("SELECT name FROM health_admin WHERE username = ?");
    $stmt->bind_param("s", $search_data);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows !== 1) {
        sendResponse('error', 'Unauthorized access');
        exit;
    }

    $admin = $result->fetch_assoc();
    $stmt->close();

    // Patient visit statistics
    $today = date('Y-m-d');
    $month = date('Y-m');
    $year = date('Y');

    $patientVisitsData = array_fill(0, 12, ['month' => '', 'visits' => 0]);
    $months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    foreach ($months as $i => $m) {
        $patientVisitsData[$i]['month'] = $m;
    }

    $stmt = $conn->prepare("SELECT created_at FROM report WHERE YEAR(created_at) = ?");
    $stmt->bind_param("s", $year);
    $stmt->execute();
    $res = $stmt->get_result();

    $yearlyPatient = $res->num_rows;
    $monthlyPatient = 0;
    $todayPatient = 0;

    while ($row = $res->fetch_assoc()) {
        $createdAt = $row['created_at'];
        $rowDate = date('Y-m-d', strtotime($createdAt));
        $rowMonth = date('Y-m', strtotime($createdAt));
        $rowMonthIndex = (int)date('n', strtotime($createdAt)) - 1;

        if ($rowDate === $today) $todayPatient++;
        if ($rowMonth === $month) $monthlyPatient++;
        if ($rowMonthIndex >= 0 && $rowMonthIndex < 12) {
            $patientVisitsData[$rowMonthIndex]['visits']++;
        }
    }
    $stmt->close();

    // Appointments
    $stmt = $conn->prepare("SELECT a.*, u.name FROM appointments a 
                            LEFT JOIN user u ON a.search_data = u.search_data 
                            WHERE YEAR(a.created_at) = ?");
    $stmt->bind_param("s", $year);
    $stmt->execute();
    $res = $stmt->get_result();

    $todaysAppointments = [];
    $todaysAppointmentsNum = 0;
    $monthlyAppointmentsNum = 0;

    $monthlyAppointments = array_map(function ($m) {
        return ['month' => $m, 'visits' => 0];
    }, $months);

    while ($row = $res->fetch_assoc()) {
        $createdAt = $row['created_at'];
        $rowDate = date('Y-m-d', strtotime($createdAt));
        $rowMonth = date('Y-m', strtotime($createdAt));
        $rowMonthIndex = (int)date('n', strtotime($createdAt)) - 1;

        if ($rowDate === $today) {
            $todaysAppointments[] = $row;
            $todaysAppointmentsNum++;
        }
        if ($rowMonth === $month) $monthlyAppointmentsNum++;
        if ($rowMonthIndex >= 0 && $rowMonthIndex < 12) {
            $monthlyAppointments[$rowMonthIndex]['visits']++;
        }
    }
    $stmt->close();

    // Medicine Stock
    $stmt = $conn->prepare("SELECT created_at FROM stock");
    $stmt->execute();
    $res = $stmt->get_result();

    $totalMedicines = $res->num_rows;
    $newMedicine = 0;

    while ($row = $res->fetch_assoc()) {
        if (date('Y-m', strtotime($row['created_at'])) === $month) {
            $newMedicine++;
        }
    }
    $stmt->close();

    // Structured response
    sendResponse('success', 'Fetched successfully', [
        'admin' => ['name' => $admin['name']],
        'visit' => [
            'today' => $todayPatient,
            'monthly' => $monthlyPatient,
            'yearly' => $yearlyPatient,
            'patientVisitsData' => $patientVisitsData,
        ],
        'appointment' => [
            'today' => $todaysAppointmentsNum,
            'monthly' => $monthlyAppointmentsNum,
            'todaysAppointments' => $todaysAppointments,
            'monthlyAppointments' => $monthlyAppointments,
        ],
        'medicine' => [
            'total' => $totalMedicines,
            'new' => $newMedicine,
        ]
    ]);

} catch (Exception $e) {
    // More detailed logging for internal diagnostics
    error_log("Admin Dashboard Error [{$e->getCode()}]: " . $e->getMessage());
    sendResponse('error', 'An internal server error occurred');
}

$conn->close();
