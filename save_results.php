<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

require_once "config.php";

$input = json_decode(file_get_contents("php://input"), true);

if (!$input || !isset($input["results"])) {
    echo json_encode(["success" => false, "error" => "No results provided"]);
    exit;
}

// Clear old results
$conn->query("TRUNCATE TABLE results");

$stmt = $conn->prepare(
    "INSERT INTO results
    (team_name, played, won, drawn, lost, base_points, bonus_points, total_points)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
);

$count = 0;
foreach ($input["results"] as $r) {
    $stmt->bind_param("siiiiddd",
        $r["name"], $r["played"], $r["won"], $r["drawn"], $r["lost"],
        $r["basePoints"], $r["bonus"], $r["total"]
    );
    if ($stmt->execute()) $count++;
}

echo json_encode(["success" => true, "inserted" => $count]);
$stmt->close();
$conn->close();
?>