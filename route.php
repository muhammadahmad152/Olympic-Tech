<?php
include("../config/db.php");

$from = $_GET['from'];
$to = $_GET['to'];

echo json_encode([
    "cheapest" => "Bus W11 - Rs 40",
    "fastest" => "Ride - Rs 200",
    "balanced" => "Bus + Auto - Rs 100"
]);
?>