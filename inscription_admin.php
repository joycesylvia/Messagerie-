<?php
header("content-type:application/json");
// je récupère les fichiers JSON envoyées

$data = json_decode(file_get_contents("php://input"), true);

$host = "localhost";
$user = "root";
$pwd = "";
$dbname = "diesel";

// connexion a la base de donnée

$conn = new mysqli($host, $user, $pwd,$dbname);

if($conn->connect_error){
    die("connection échouée :" .$conn->connect_error);
}else{
    // echo "connection réussie";
}   



if($_SERVER["REQUEST_METHOD"] =="POST") {
    $nom = $data['nom'];
    $prenom = $data['prenom'];
    $email = $data['email'];
    $pwd = $data['pwd'];
}


// je sécureise les dnnées

$nom = $conn->real_escape_string($data['nom']);
$prenom = $conn->real_escape_string($data['prenom']);
$email = $conn->real_escape_string($data['email']);
$pwd = password_hash($data['pwd'], PASSWORD_DEFAULT);

// insertion de la requete sql

$sql = "INSERT INTO administrateur(nom, prenom, email, PASSWORD) VALUES ('$nom', '$prenom', '$email', '$pwd')" ;

if ($conn->query($sql) === TRUE) {
    echo "Admin enregistré avec succès";
} else {
    echo "Erreur: " . $conn->error;
}

$conn->close();
?>