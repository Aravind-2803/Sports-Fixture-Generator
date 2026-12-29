<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");

require_once "config.php";

$input = json_decode(file_get_contents("php://input"), true);
if (!$input) $input = $_POST;

// Validate required fields
$required = ["teamName","captainName","sport","city","strength",
             "email","phone","pinCode","dob"];
foreach ($required as $key) {
    if (empty($input[$key])) {
        echo json_encode(["success" => false, "error" => "Missing: $key"]);
        exit;
    }
}

$stmt = $conn->prepare(
    "INSERT INTO teams
    (team_name, captain_name, sport, city, strength, email, phone, pin_code, dob)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)"
);

$stmt->bind_param(
    "ssssissss",
    $input["teamName"],
    $input["captainName"],
    $input["sport"],
    $input["city"],
    $input["strength"],
    $input["email"],
    $input["phone"],
    $input["pinCode"],
    $input["dob"]
);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "id" => $stmt->insert_id]);
} else {
    echo json_encode(["success" => false, "error" => $stmt->error]);
}

$stmt->close();
$conn->close();
?>