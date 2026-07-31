<?php 
    $conn = new mysqli("localhost","root","","diesel");

    $conn->query("UPDATE notifications SET statu = 1 WHERE statut =0");

    echo "ok";
?>