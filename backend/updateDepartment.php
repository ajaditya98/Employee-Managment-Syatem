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

    $id = isset($data['id']) ? intval($data['id']) : 0;
    $department_name = isset($data['department_name']) ? trim($data['department_name']) : '';

    if ($id <= 0 || empty($department_name)) {
        http_response_code(400);
        echo json_encode(array("message" => "Department ID and name are required."));
        exit();
    }

    $query = "UPDATE departments SET department_name = ? WHERE id = ?";
    
    if ($stmt = mysqli_prepare($conn, $query)) {
        mysqli_stmt_bind_param($stmt, "si", $department_name, $id);
        try {
            if (mysqli_stmt_execute($stmt)) {
                echo json_encode(array("message" => "Department updated successfully"));
            } else {
                http_response_code(500);
                echo json_encode(array("message" => "Department not updated"));
            }
        } catch (mysqli_sql_exception $e) {
            $errNo = $e->getCode();
            $errStr = $e->getMessage();
            
            if ($errNo === 1062 || strpos($errStr, '1062') !== false) {
                http_response_code(409); // Conflict
                echo json_encode(array("message" => "Department name already exists"));
            } else {
                http_response_code(500);
                echo json_encode(array("message" => "Department not updated", "error" => $errStr));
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
