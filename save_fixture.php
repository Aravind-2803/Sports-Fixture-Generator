<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");

require_once "config.php";

$input = json_decode(file_get_contents("php://input"), true);

if (!$input || !isset($input["matches"])) {
    echo json_encode(["success" => false, "error" => "No matches provided"]);
    exit;
}

// Clear old matches (fresh fixture)
$conn->query("TRUNCATE TABLE matches");

$stmt = $conn->prepare(
    "INSERT INTO matches (match_no, team_a, team_b, venue, match_date)
     VALUES (?, ?, ?, ?, ?)"
);

$count = 0;
foreach ($input["matches"] as $m) {
    $date = ($m["date"] === "—") ? null : $m["date"];
    $stmt->bind_param("issss",
        $m["id"], $m["teamA"], $m["teamB"], $m["venue"], $date
    );
    if ($stmt->execute()) $count++;
}

echo json_encode(["success" => true, "inserted" => $count]);
$stmt->close();
$conn->close();
?>