<?php 
$host = "localhost";
$user = "root";
$password = "";
$dbname = "diesel";

$conn = new mysqli("localhost", "root","","diesel");

$result = $conn->query("SELECT * FROM notification ORDER BY id DESC LIMIT 5");

$notifications = [];
$non_lu = 0;

while($row = $result->fetch_assoc()) {
    if($row['statut'] == 0) {
        $nom_lu ++;
    }
    $notifications [] = $row;

    echo json_encode([
        "total" => $non_lu,
        "data" => $notifications
    ]);
}
?>