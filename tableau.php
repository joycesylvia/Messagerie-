<?php
    // Connexion à votre base de données
    $servername = "localhost";
    $username = "root";
    $password = "";
    $dbname = "diesel";
    $conn = new mysqli("localhost", "root", "", "diesel");

    // On compte les utilisateurs
    $result = $conn->query("SELECT COUNT(*) as total FROM utilisateurs");
    // $result = $conn->query("SELECT COUNT(*)  FROM utilisateurs")->fetch_column();
    $row = $result->fetch_assoc();
    $totalUsers = $row['total'];

    // Récupérer tous les utilisateurs pour le tableau
    $users = $conn->query("SELECT * FROM utilisateurs");

?>



<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tableau de bord-Administrateur</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
    <link rel="stylesheet" href="tableau.css">
    <script src="https://pusher.com"></script>

    <!-- Box Icons Font CDN LINK -->
</head>
<body>
    <header class="hero">
        <nav>
            <div class="navbar">
                <div class="logo"><a href="#">JIM DIESEL</a></div>
                <div class="nav-link">
                    <ul class="link">
                        <!-- <li>
                            <a href="notification.html">🔔</a>
                        </li> -->
                        <li style="position:relative">
                            <a href="#">🔔</a>
                            <span id="badge-notif" style="
                                display:none; position:absolute; top:-5px; right:-8px;
                                background:#bd0404; color:#fff; border-radius:50%;
                                width:18px; height:18px; font-size:11px;
                                display:flex; align-items:center; justify-content:center;
                            ">0</span>
                        </li>
                        <li>
                            <a href="acceuil.html" class="important">Acceuil</a>
                        </li>
                        <li>
                            <a href="profil_admin.html" class="important" id="btn1">👤Mon profil</a>
                        </li>
                        <li>
                            <a href="connexion.html" class="important">Deconnexion</a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </header>
    <main>
        <div class="main-section">

            <div class="titre">
                <h2>Tableau de bord</h2>
                <p>Gérez vos utilisateurs et cartes d'identité numériques</p>
            </div>

            <div class="container">

                <div class="debut-card">
                    <div class="icon">👥</div>
                    <div class="info">
                        <h2 id="users"> <?= $totalUsers ?> </h2>
                        <p>Utilisateur</p>
                    </div>
                </div>

                <div class="debut-card">
                    <div class="icon">🪪</div>
                    <div class="info">
                        <h2 id="cartes">0</h2>
                        <p>Cartes générées</p>
                    </div>
                </div>


                <div class="debut-card">
                    <div class="icon">🔔</div>
                    <div class="info">
                        <h2 id="notifications">0</h2>
                        <p>Notifications</p>
                    </div>
                </div>


                <div class="debut-card">
                    <div class="icon">✅</div>
                    <div class="info">
                        <h2 id="actifs">0</h2>
                        <p>Actifs</p>
                    </div>
                </div>

            </div>

            <section>
                <div class="section-container">

                    <div class="input-box">
                        <!-- <span class="res-icon">🔍</span> -->
                        <input type="search" name="" id="" placeholder="Rechercher un utilisateur"><button type="button" onclick="recherche()"> <i class="fa-solid fa-magnifying-glass"></i>recherche</button>
                    </div>

                </div>
            </section>

            <div class="tableau-section">
                <table id="tableau">
                    <thead>
                        <tr>
                            <th><input type="checkbox" name="" id=""></th>
                            <th>nom</th>
                            <th>prénom</th>
                            <th>niveau/poste</th>
                            <th>email</th>
                            <th>date d'inscription</th>
                            <th>action</th>
                        </tr>
                        <!-- <button type="button">voir</button> -->
                    </thead>
                    <tbody id="tbody-users">
                        <!-- Les lignes seront injectées ici par JavaScript -->
                         <tbody id="tbody-users">
                            <?php while($user = $users->fetch_assoc()): ?>
                            <tr>
                                <td><input type="checkbox" name=""></td>
                                <td id="nom_1" style="color: #fff;"><?= htmlspecialchars($user['nom']) ?></td>
                                <td id="prenom" style="color: #fff;"><?= htmlspecialchars($user['prenom']) ?></td>
                                <td id="niveau" style="color: #fff;"><?= htmlspecialchars($user['niveau_poste']) ?></td>
                                <td id="email" style="color: #fff;"><?= htmlspecialchars($user['email']) ?></td>
                                <td id="date" style="color: #fff;"><?= htmlspecialchars($user['date_inscription']) ?></td>
                                <td>
                                    <button class="btn-voir"> <i class="fa-solid fa-eye"></i> Voir</button>
                                    <button class="btn-modifier" id="modifi" onclick="me()"> <i class="fa-solid fa-pen-to-square"></i> Modifier</button>
                                    <!-- <button class="btn-supprimer" id="supprime" onclick="delet()">❌ Supprimer</button> -->
                                     <button class="btn-supprimer" 
                                        onclick="confirmerSuppression(<?= $user['id'] ?>, '<?= htmlspecialchars($user['nom']) ?>')">
                                        <i class="fa-solid fa-trash"></i> Supprimer
                                    </button>
                                </td>
                            </tr>
                            <?php endwhile; ?>
                        </tbody>            
                </table>
            </div>

        </div>
    </main>

    <!-- Modale de confirmation -->
    <div id="modale" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; 
        background:rgba(0,0,0,0.7); justify-content:center; align-items:center; z-index:999;">
        <div style="background:#2a2a2a; border:1px solid #e45050; border-radius:20px; padding:30px; text-align:center;">
            <h2 style="color:#fff;">Confirmer la suppression ❌</h2>
            <p style="color:#bcbbbb; margin:15px 0;">Voulez-vous vraiment supprimer <span id="nom-user" style="color:#e45050;"></span> ?<br>Cette action est irréversible.</p>
            <div>
                <button onclick="fermerModale()" style="background:#423c3c; color:#fff; padding:10px 20px; border-radius:10px; border:none; cursor:pointer; margin-right:10px;">Annuler</button>
                <a id="lien-supprimer" href="#" style="background:#e45050; color:#fff; padding:10px 20px; border-radius:10px; text-decoration:none;">Supprimer</a>
            </div>
        </div>
    </div>

    <script src="./tableau.js"></script>


</body>
</html>