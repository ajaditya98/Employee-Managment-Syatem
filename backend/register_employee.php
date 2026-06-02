<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    include 'connection.php';

    $input = file_get_contents("php://input");
    $data = json_decode($input, true);

    if (!is_array($data)) {
        $data = $_POST;
    }

    $employeeId = isset($data['employeeId']) ? trim($data['employeeId']) : '';
    $name = isset($data['name']) ? trim($data['name']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $password = isset($data['password']) ? trim($data['password']) : '';
    $mobile = isset($data['mobile']) ? trim($data['mobile']) : '';
    $department = isset($data['department']) ? trim($data['department']) : '';
    $designation = isset($data['designation']) ? trim($data['designation']) : '';
    $joiningDate = isset($data['joiningDate']) ? trim($data['joiningDate']) : '';

    if (empty($employeeId) || empty($name) || empty($email) || empty($password) || empty($mobile) || empty($department)) {
        http_response_code(400);
        echo json_encode(array("message" => "All fields except Designation and Joining Date are required."));
        exit();
    }

    // Hash the password securely
    $hashed_password = password_hash($password, PASSWORD_BCRYPT);
    $role = 'employee';
    $approval_status = 'pending';
    $status = 'Inactive'; // Newly registered employees are INACTIVE by default

    $query = "INSERT INTO employees (employeeId, name, email, password, mobile, department, designation, joiningDate, status, role, approval_status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
    
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "sssssssssss", $employeeId, $name, $email, $hashed_password, $mobile, $department, $designation, $joiningDate, $status, $role, $approval_status);
        
        try {
            if (mysqli_stmt_execute($stmt)) {
                http_response_code(201);
                echo json_encode(array("message" => "Registration successful. Waiting for admin approval."));
            } else {
                http_response_code(500);
                echo json_encode(array("message" => "Registration failed."));
            }
        } catch (mysqli_sql_exception $e) {
            $errNo = $e->getCode();
            $errStr = $e->getMessage();
            
            // Check for duplicate entry error code (1062) or message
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
                echo json_encode(array("message" => "Registration failed", "error" => $errStr));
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
