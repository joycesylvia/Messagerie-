<?php
    // connexion à la base de donnée

    $host = "localhost";
    $user = "root";
    $password = "";
    $dbname = "diesel";

    $conn = new mysqli($host,$user,$password,$dbname);

    // véfication de la connexion à la base de donnée
    if($conn->connect_error) {
        die("erreur de connexion a la base de donnée:".$conn->connect_error);
    }


    if ($_SERVER["REQUEST_METHOD"] == "POST") {

        $nom          = $conn->real_escape_string($_POST['nom']);
        $prenom       = $conn->real_escape_string($_POST['prenom']);
        $niveau_poste = $conn->real_escape_string($_POST['niveau_poste']);
        $email        = $conn->real_escape_string($_POST['email']);
        $password     = password_hash($_POST['password'], PASSWORD_DEFAULT);

        $sql = "INSERT INTO utilisateurs (nom, prenom, niveau_poste, email, password)
                VALUES ('$nom', '$prenom', '$niveau_poste', '$email', '$password')";

        if ($conn->query($sql) === true) {
            // echo "$nom $prenom ✅ Inscription réussie avec succès !";
            header("location:acceuil.html");
        } else {
            echo "Erreur : " . $conn->error;
        }
    }

    $conn->close();
?>