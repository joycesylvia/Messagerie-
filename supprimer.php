<?php
$conn = new mysqli("localhost", "root", "", "diesel");

if(isset($_GET['id'])) {
    $id = intval($_GET['id']); // sécurité
    $conn->query("DELETE FROM utilisateurs WHERE id = $id");
}

header("Location: tableau.php");
exit();
?>