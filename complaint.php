<?php
include("../config/db.php");

$type = $_POST['type'];
$desc = $_POST['description'];

$sql = "INSERT INTO complaints (type, description, status) 
        VALUES ('$type', '$desc', 'Pending')";

if ($conn->query($sql)) {
    echo "Complaint Submitted";
} else {
    echo "Error";
}
?>