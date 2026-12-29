<?php
// =====================================================
// Database Configuration — XAMPP default
// =====================================================
$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = "";                   // XAMPP default: empty password
$DB_NAME = "sports_fixture";

// Create connection
$conn = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);

if ($conn->connect_error) {
    header("Content-Type: application/json");
    echo json_encode([
        "success" => false,
        "error" => "DB connection failed: " . $conn->connect_error
    ]);
    exit;
}

// Set UTF-8
$conn->set_charset("utf8mb4");
?>