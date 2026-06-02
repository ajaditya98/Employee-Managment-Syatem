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

    $employee_id = isset($data['employee_id']) ? trim($data['employee_id']) : '';
    $title = isset($data['title']) ? trim($data['title']) : '';
    $description = isset($data['description']) ? trim($data['description']) : '';
    $deadline = isset($data['deadline']) ? trim($data['deadline']) : '';

    if (empty($employee_id) || empty($title) || empty($deadline)) {
        http_response_code(400);
        echo json_encode(array("message" => "Employee ID, Task Title, and Deadline are required fields."));
        exit();
    }

    $status = 'pending';
    $query = "INSERT INTO tasks (employee_id, title, description, deadline, status) VALUES (?, ?, ?, ?, ?)";
    
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "sssss", $employee_id, $title, $description, $deadline, $status);
        
        if (mysqli_stmt_execute($stmt)) {
            http_response_code(201);
            $inserted_id = mysqli_insert_id($conn);
            echo json_encode(array(
                "message" => "Task assigned successfully",
                "task" => array(
                    "id" => $inserted_id,
                    "employee_id" => $employee_id,
                    "title" => $title,
                    "description" => $description,
                    "deadline" => $deadline,
                    "status" => $status
                )
            ));
        } else {
            http_response_code(500);
            echo json_encode(array("message" => "Failed to assign task", "error" => mysqli_stmt_error($stmt)));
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
