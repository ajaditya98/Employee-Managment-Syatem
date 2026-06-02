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

    $department_name = isset($data['department_name']) ? trim($data['department_name']) : '';

    if (empty($department_name)) {
        http_response_code(400);
        echo json_encode(array("message" => "Department name is required."));
        exit();
    }

    $query = "INSERT INTO departments (department_name) VALUES (?)";
    
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "s", $department_name);
        try {
            if (mysqli_stmt_execute($stmt)) {
                http_response_code(201);
                $inserted_id = mysqli_insert_id($conn);
                echo json_encode(array(
                    "message" => "Department added successfully",
                    "department" => array(
                        "id" => $inserted_id,
                        "department_name" => $department_name
                    )
                ));
            } else {
                http_response_code(500);
                echo json_encode(array("message" => "Department not added"));
            }
        } catch (mysqli_sql_exception $e) {
            $errNo = $e->getCode();
            $errStr = $e->getMessage();
            if ($errNo === 1062 || strpos($errStr, '1062') !== false) {
                http_response_code(409); // Conflict
                echo json_encode(array("message" => "Department name already exists"));
            } else {
                http_response_code(500);
                echo json_encode(array("message" => "Department not added", "error" => $errStr));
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
