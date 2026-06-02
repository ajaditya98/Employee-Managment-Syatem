<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

if ($_SERVER["REQUEST_METHOD"] === "GET") {
    include 'connection.php';

    $employee_id = isset($_GET['employeeId']) ? trim($_GET['employeeId']) : '';

    if (empty($employee_id)) {
        http_response_code(400);
        echo json_encode(array("message" => "Employee ID parameter is required."));
        exit();
    }

    $query = "SELECT * FROM tasks WHERE employee_id = ? ORDER BY id DESC";
    
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "s", $employee_id);
        mysqli_stmt_execute($stmt);
        $result = mysqli_stmt_get_result($stmt);
        
        $tasks = array();
        while ($row = mysqli_fetch_assoc($result)) {
            $tasks[] = array(
                "id" => intval($row["id"]),
                "employee_id" => $row["employee_id"],
                "title" => $row["title"],
                "description" => $row["description"],
                "deadline" => $row["deadline"],
                "status" => $row["status"],
                "created_at" => $row["created_at"]
            );
        }
        echo json_encode($tasks);
        mysqli_stmt_close($stmt);
    } else {
        http_response_code(500);
        echo json_encode(array("message" => "Failed to fetch tasks", "error" => mysqli_error($conn)));
    }
} else {
    http_response_code(405);
    echo json_encode(array("message" => "Method Not Allowed. Only GET requests are accepted."));
}
?>
