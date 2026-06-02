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

    $taskId = isset($data['taskId']) ? intval($data['taskId']) : 0;
    $status = isset($data['status']) ? trim($data['status']) : '';

    if ($taskId <= 0 || !in_array($status, ['pending', 'in-progress', 'completed'])) {
        http_response_code(400);
        echo json_encode(array("message" => "Task ID and a valid status ('pending', 'in-progress', 'completed') are required."));
        exit();
    }

    $query = "UPDATE tasks SET status = ? WHERE id = ?";
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "si", $status, $taskId);
        
        if (mysqli_stmt_execute($stmt)) {
            echo json_encode(array("message" => "Task status updated successfully"));
        } else {
            http_response_code(500);
            echo json_encode(array("message" => "Failed to update task status", "error" => mysqli_stmt_error($stmt)));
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
