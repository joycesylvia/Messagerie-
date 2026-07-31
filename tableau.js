
let nom_1 = document.getElementById("nom_1").value;
let prenom = document.getElementById("prenom");
let niveau = document.getElementById("niveau");
let email = document.getElementById("email");
let date = document.getElementById("date");
let modifi = document.getElementById("modifi");
let supprime = document.getElementById("supprime");

let modifications = document.getElementById("modifications");


addEventListener('click', edite);

function me() {
    const NewName = prompt('souhaitez vous changer le nom de utilisateur', document.getElementById('nom_1').textContent);
    if(NewName) {
        document.getElementById("nom_1").textContent = NewName;
        // document.getElementById("prenom").textContent = NewName;
    }
    const NewSurname = prompt('souhaitez vous changer le prenom utilisateur', document.getElementById('prenom').textContent);
    if(NewSurname) {
        document.getElementById("prenom").textContent = NewSurname;
    }
    const level = prompt('souhaitez vous changer le niveau utilisateur ', document.getElementById('niveau').textContent);
    if(level) {
        document.getElementById("niveau").textContent = level;
    }
    const Mail = prompt('souhaitez vous changer email  de utilisateur', document.getElementById('email').textContent);
    if(Mail) {
        document.getElementById("email").textContent = Mail;
    }
    const Date = prompt('souhaitez vous changer la date inscription utilisateur', document.getElementById('date').textContent);
    if(Date) {
        document.getElementById("date").textContent = Date;
    }
}

function confirmerSuppression(id, nom) {
    document.getElementById("nom-user").textContent = nom;
    document.getElementById("lien-supprimer").href = "supprimer.php?id=" + id;
    document.getElementById("modale").style.display = "flex";

    new Notification("suppresion d'utilisateur ! 👤",{
        body:"un utlisateur vient d'etre supprimer"
    })
}

function fermerModale() {
    document.getElementById("modale").style.display = "none";
}

function recherche() {
    // function rechercher() {
    let input = document.getElementById("recherche").value.toLowerCase();
    let lignes = document.querySelectorAll("#tbody-users tr");

    lignes.forEach(function(ligne) {
        let texte = ligne.textContent.toLowerCase();
        if(texte.includes(input)) {
            ligne.style.display = "";
        } else {
            ligne.style.display = "none";
        }
    });


    // Recherche en temps réel pendant la saisie
    document.getElementById("recherche").addEventListener("keyup", rechercher);
}
window.addEventListener("storage",function(event) {
    if(event.key === "notification") {
        alert(event.newValue);
    }
});
// quant un nouvel utilisateur s'inscris

new Notification("nouvel utilisateur inscrit !👤",{
    body: "un nouvel utilisateur vient de s'inscrire"
})

// function delet() {
//     window.location.href = "supprimer.html";
// }


// // =============================================
// //  TABLEAU DE BORD — tableau.js
// //  Notifications + bugs corrigés
// // =============================================


// // --- 1. DEMANDER LA PERMISSION AU CHARGEMENT ---
// document.addEventListener("DOMContentLoaded", function () {
//     if ("Notification" in window && Notification.permission === "default") {
//         Notification.requestPermission();
//     }

//     // Vérifier si on arrive après une inscription (paramètre URL)
//     const params = new URLSearchParams(window.location.search);
//     if (params.get("nouveau") === "1") {
//         envoyerNotification(
//             "Nouvel utilisateur inscrit ! 👤",
//             "Un nouvel utilisateur vient de rejoindre le système.",
//             "success"
//         );
//         // Incrémenter le compteur de notifications
//         incrementerNotifications();
//     }

//     // Vérifier si on arrive après une suppression
//     if (params.get("supprime") === "1") {
//         const nom = params.get("nom") || "L'utilisateur";
//         envoyerNotification(
//             "Suppression effectuée ✅",
//             nom + " a été supprimé avec succès.",
//             "danger"
//         );
//     }
// });


// // --- 2. FONCTION CENTRALE POUR ENVOYER UNE NOTIFICATION ---
// function envoyerNotification(titre, message, type = "info") {
//     // Notification navigateur
//     if (Notification.permission === "granted") {
//         const icons = {
//             success : "✅",
//             danger  : "❌",
//             warning : "⚠️",
//             info    : "ℹ️"
//         };
//         new Notification(titre, {
//             body: message,
//             // icon: "/favicon.ico"  // décommente si tu as une icône
//         });
//     }

//     // Toast in-page (s'affiche toujours)
//     afficherToast(titre, message, type);
// }


// // --- 3. TOAST IN-PAGE ---
// function afficherToast(titre, message, type) {
//     // Créer le conteneur s'il n'existe pas
//     let container = document.getElementById("toast-container");
//     if (!container) {
//         container = document.createElement("div");
//         container.id = "toast-container";
//         container.style.cssText = `
//             position: fixed;
//             bottom: 20px;
//             right: 20px;
//             display: flex;
//             flex-direction: column;
//             gap: 10px;
//             z-index: 9999;
//         `;
//         document.body.appendChild(container);
//     }

//     const couleurs = {
//         success : "#0da578",
//         danger  : "#bd0404",
//         warning : "#c7720b",
//         info    : "#1a6db5"
//     };
//     const icones = {
//         success : "✅",
//         danger  : "❌",
//         warning : "⚠️",
//         info    : "ℹ️"
//     };

//     const toast = document.createElement("div");
//     toast.style.cssText = `
//         background: #1e1e1e;
//         border-left: 4px solid ${couleurs[type] || couleurs.info};
//         border-radius: 8px;
//         padding: 14px 18px;
//         min-width: 280px;
//         max-width: 360px;
//         box-shadow: 0 4px 20px rgba(0,0,0,0.5);
//         animation: slideIn 0.3s ease;
//         display: flex;
//         align-items: flex-start;
//         gap: 10px;
//     `;
//     toast.innerHTML = `
//         <span style="font-size:1.2rem">${icones[type] || "ℹ️"}</span>
//         <div style="flex:1">
//             <div style="color:#fff; font-weight:700; font-size:0.9rem; margin-bottom:3px">${titre}</div>
//             <div style="color:#aaa; font-size:0.8rem">${message}</div>
//         </div>
//         <button onclick="this.parentElement.remove()" style="background:none; border:none; color:#aaa; cursor:pointer; font-size:1rem; padding:0; line-height:1">✕</button>
//     `;

//     // Ajouter animation CSS si pas encore présente
//     if (!document.getElementById("toast-style")) {
//         const style = document.createElement("style");
//         style.id = "toast-style";
//         style.textContent = `
//             @keyframes slideIn {
//                 from { opacity:0; transform: translateX(100px); }
//                 to   { opacity:1; transform: translateX(0); }
//             }
//         `;
//         document.head.appendChild(style);
//     }

//     container.appendChild(toast);

//     // Auto-suppression après 4 secondes
//     setTimeout(() => {
//         toast.style.opacity = "0";
//         toast.style.transition = "opacity 0.3s";
//         setTimeout(() => toast.remove(), 300);
//     }, 4000);
// }


// // --- 4. COMPTEUR DE NOTIFICATIONS (carte du tableau de bord) ---
// function incrementerNotifications() {
//     const el = document.getElementById("notifications");
//     if (el) {
//         el.textContent = parseInt(el.textContent || 0) + 1;
//     }
// }


// // --- 5. MODIFICATION D'UN UTILISATEUR (corrigé — fonctionne par ligne) ---
// function me(btn) {
//     // On remonte au <tr> parent du bouton cliqué
//     const ligne = btn.closest("tr");

//     const tdNom    = ligne.querySelector(".td-nom");
//     const tdPrenom = ligne.querySelector(".td-prenom");
//     const tdNiveau = ligne.querySelector(".td-niveau");
//     const tdEmail  = ligne.querySelector(".td-email");
//     const tdDate   = ligne.querySelector(".td-date");

//     const newNom = prompt("Modifier le nom :", tdNom.textContent.trim());
//     if (newNom !== null && newNom.trim() !== "") tdNom.textContent = newNom;

//     const newPrenom = prompt("Modifier le prénom :", tdPrenom.textContent.trim());
//     if (newPrenom !== null && newPrenom.trim() !== "") tdPrenom.textContent = newPrenom;

//     const newNiveau = prompt("Modifier le niveau/poste :", tdNiveau.textContent.trim());
//     if (newNiveau !== null && newNiveau.trim() !== "") tdNiveau.textContent = newNiveau;

//     const newEmail = prompt("Modifier l'email :", tdEmail.textContent.trim());
//     if (newEmail !== null && newEmail.trim() !== "") tdEmail.textContent = newEmail;

//     const newDate = prompt("Modifier la date d'inscription :", tdDate.textContent.trim());
//     if (newDate !== null && newDate.trim() !== "") tdDate.textContent = newDate;

//     // Notification après modification
//     envoyerNotification(
//         "Modification enregistrée ✏️",
//         tdNom.textContent + " " + tdPrenom.textContent + " a été modifié.",
//         "warning"
//     );
// }


// // --- 6. MODALE DE SUPPRESSION ---
// function confirmerSuppression(id, nom) {
//     document.getElementById("nom-user").textContent = nom;
//     document.getElementById("lien-supprimer").href = "supprimer.php?id=" + id + "&nom=" + encodeURIComponent(nom);
//     document.getElementById("modale").style.display = "flex";
// }

// function fermerModale() {
//     document.getElementById("modale").style.display = "none";
// }


// // --- 7. RECHERCHE CORRIGÉE ---
// const inputRecherche = document.getElementById("recherche");

// // Recherche en temps réel pendant la saisie
// if (inputRecherche) {
//     inputRecherche.addEventListener("keyup", filtrerTableau);
// }

// function recherche() {
//     filtrerTableau();
// }

// function filtrerTableau() {
//     const valeur = document.getElementById("recherche").value.toLowerCase();
//     const lignes = document.querySelectorAll("#tbody-users tr");

//     lignes.forEach(function (ligne) {
//         const texte = ligne.textContent.toLowerCase();
//         ligne.style.display = texte.includes(valeur) ? "" : "none";
//     });
// }