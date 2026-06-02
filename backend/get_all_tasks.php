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

    $query = "SELECT t.*, e.name AS employee_name FROM tasks t LEFT JOIN employees e ON t.employee_id = e.employeeId ORDER BY t.id DESC";
    
    $result = mysqli_query($conn, $query);

    if ($result) {
        $tasks = array();
        while ($row = mysqli_fetch_assoc($result)) {
            $tasks[] = array(
                "id" => intval($row["id"]),
                "employee_id" => $row["employee_id"],
                "employee_name" => $row["employee_name"] ? $row["employee_name"] : "Unknown/Deleted Employee",
                "title" => $row["title"],
                "description" => $row["description"],
                "deadline" => $row["deadline"],
                "status" => $row["status"],
                "created_at" => $row["created_at"]
            );
        }
        echo json_encode($tasks);
    } else {
        http_response_code(500);
        echo json_encode(array("message" => "Failed to fetch tasks", "error" => mysqli_error($conn)));
    }
} else {
    http_response_code(405);
    echo json_encode(array("message" => "Method Not Allowed. Only GET requests are accepted."));
}
?>
