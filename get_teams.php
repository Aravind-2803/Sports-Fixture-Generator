<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

require_once "config.php";

$result = $conn->query("SELECT * FROM teams ORDER BY id ASC");

$teams = [];
while ($row = $result->fetch_assoc()) {
    $teams[] = [
        "id"       => (int)$row["id"],
        "name"     => $row["team_name"],
        "captain"  => $row["captain_name"],
        "sport"    => $row["sport"],
        "city"     => $row["city"],
        "strength" => (int)$row["strength"],
        "email"    => $row["email"],
        "phone"    => $row["phone"],
        "pinCode"  => $row["pin_code"],
        "dob"      => $row["dob"]
    ];
}

echo json_encode(["success" => true, "teams" => $teams]);
$conn->close();
?>