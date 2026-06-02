<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

// Handle OPTIONS request for CORS preflight
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

// Only proceed if the request method is POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    include 'connection.php';

    // Parse JSON input if content type is application/json, otherwise fallback to $_POST
    $input = file_get_contents("php://input");
    $data = json_decode($input, true);

    if (!is_array($data)) {
        $data = $_POST;
    }

    // Safely extract and default each field to avoid "Undefined array key" warnings
    $employeeId = isset($data['employeeId']) ? trim($data['employeeId']) : '';
    $name = isset($data['name']) ? trim($data['name']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $mobile = isset($data['mobile']) ? trim($data['mobile']) : (isset($data['phone']) ? trim($data['phone']) : '');
    $department = isset($data['department']) ? trim($data['department']) : '';
    $designation = isset($data['designation']) ? trim($data['designation']) : '';
    $joiningDate = isset($data['joiningDate']) ? trim($data['joiningDate']) : (isset($data['join_date']) ? trim($data['join_date']) : '');
    $status = isset($data['status']) ? trim($data['status']) : 'Active';

    // Validate required fields
    if (empty($employeeId) || empty($name) || empty($email) || empty($mobile) || empty($department)) {
        http_response_code(400);
        echo json_encode(array("message" => "Employee ID, Name, Email, Mobile, and Department are required fields."));
        exit();
    }

    // Use prepared statements to prevent SQL Injection
    $query = "INSERT INTO employees (employeeId, name, email, mobile, department, designation, joiningDate, status, approval_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'approved')";
    
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "ssssssss", $employeeId, $name, $email, $mobile, $department, $designation, $joiningDate, $status);
        
        try {
            if (mysqli_stmt_execute($stmt)) {
                http_response_code(201);
                echo json_encode(array("message" => "Employee added successfully"));
            } else {
                http_response_code(500);
                echo json_encode(array("message" => "Employee not added"));
            }
        } catch (mysqli_sql_exception $e) {
            $errNo = $e->getCode();
            $errStr = $e->getMessage();
            
            if ($errNo === 1062 || strpos($errStr, '1062') !== false) {
                http_response_code(409); // Conflict
                if (strpos($errStr, 'email') !== false) {
                    echo json_encode(array("message" => "Email already exists"));
                } else if (strpos($errStr, 'employeeId') !== false) {
                    echo json_encode(array("message" => "Employee ID already exists"));
                } else {
                    echo json_encode(array("message" => "Employee ID or Email already exists"));
                }
            } else {
                http_response_code(500);
                echo json_encode(array("message" => "Employee not added", "error" => $errStr));
            }
        }
        mysqli_stmt_close($stmt);
    } else {
        http_response_code(500);
        echo json_encode(array("message" => "Failed to prepare query", "error" => mysqli_error($conn)));
    }
} else {
    http_response_code(405);
    echo json_encode(array("message" => "Method Not Allowed. Only POST requests are accepted."));
}
?>