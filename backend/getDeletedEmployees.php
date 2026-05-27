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

    $query = "SELECT * FROM employees WHERE deletedAt IS NOT NULL ORDER BY id DESC";
    $result = mysqli_query($conn, $query);

    if ($result) {
        $employees = array();
        while ($row = mysqli_fetch_assoc($result)) {
            $employees[] = $row;
        }
        echo json_encode($employees);
    } else {
        http_response_code(500);
        echo json_encode(array("message" => "Failed to fetch deleted employees", "error" => mysqli_error($conn)));
    }
} else {
    http_response_code(405);
    echo json_encode(array("message" => "Method Not Allowed. Only GET requests are accepted."));
}
?>
