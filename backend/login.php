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

    $email = isset($data['email']) ? trim($data['email']) : '';
    $password = isset($data['password']) ? trim($data['password']) : '';

    if (empty($email) || empty($password)) {
        http_response_code(400);
        echo json_encode(array("status" => "error", "message" => "Email and Password are required."));
        exit();
    }

    // 1. Check hardcoded admin credentials first
    $ADMIN_EMAIL = "admin@gmail.com";
    $ADMIN_PASSWORD = "123456";

    if ($email === $ADMIN_EMAIL && $password === $ADMIN_PASSWORD) {
        echo json_encode(array(
            "status" => "success",
            "role" => "admin",
            "user" => array(
                "name" => "System Admin",
                "email" => $ADMIN_EMAIL
            ),
            "message" => "Welcome back, Admin!"
        ));
        exit();
    }

    // 2. Query database for employee details
    $query = "SELECT * FROM employees WHERE email = ? AND deletedAt IS NULL LIMIT 1";
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "s", $email);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        
        if ($row = mysqli_fetch_assoc($result)) {
            // Check password
            if (empty($row['password'])) {
                http_response_code(401);
                echo json_encode(array("status" => "error", "message" => "This account is not set up for login. Please register first."));
                exit();
            }

            if (password_verify($password, $row['password'])) {
                // Check approval status
                $approval = $row['approval_status'];
                if ($approval === 'pending') {
                    http_response_code(403); // Forbidden
                    echo json_encode(array("status" => "error", "message" => "Waiting for admin approval"));
                } else if ($approval === 'rejected') {
                    http_response_code(403); // Forbidden
                    echo json_encode(array("status" => "error", "message" => "Your account has been rejected"));
                } else if ($approval === 'approved') {
                    // Successful login
                    echo json_encode(array(
                        "status" => "success",
                        "role" => $row['role'],
                        "user" => array(
                            "employeeId" => $row['employeeId'],
                            "name" => $row['name'],
                            "email" => $row['email'],
                            "mobile" => $row['mobile'],
                            "department" => $row['department'],
                            "designation" => $row['designation'],
                            "joiningDate" => $row['joiningDate']
                        ),
                        "message" => "Login successful"
                    ));
                } else {
                    http_response_code(403);
                    echo json_encode(array("status" => "error", "message" => "Invalid approval status"));
                }
            } else {
                http_response_code(401); // Unauthorized
                echo json_encode(array("status" => "error", "message" => "Invalid email or password"));
            }
        } else {
            http_response_code(401); // Unauthorized
            echo json_encode(array("status" => "error", "message" => "Invalid email or password"));
        }
        mysqli_stmt_close($stmt);
    } else {
        http_response_code(500);
        echo json_encode(array("status" => "error", "message" => "Failed to prepare query", "error" => mysqli_error($conn)));
    }
} else {
    http_response_code(405);
    echo json_encode(array("status" => "error", "message" => "Method Not Allowed. Only POST requests are accepted."));
}
?>
