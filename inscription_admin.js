

// déclaration des variables

let nom = document.getElementById("nom");
let prenom = document.getElementById("prenom");
let email = document.getElementById("email");
let matricule = document.getElementById("matricule");
// let select = document.getElementById("select");
let pwd = document.getElementById("pwd");
let cpwd = document.getElementById("cpwd");
let code = document.getElementById("code");



// insertion des paragraphes en dessous des inputs

let result = document.getElementById("result");
let resulta = document.getElementById("resulta");
let resultb = document.getElementById("resultb");
let result_d = document.getElementById("result_d");
// let result_select = document.getElementById("result_select");
let result_pwd = document.getElementById("result_pwd");
let result_cpwd = document.getElementById("result_cpwd");
let result_cp = document.getElementById("result_cp");
let message = document.getElementById("message");



function  envoyer(){
    let valide = true;

    if(!nom.value) {
        result.textContent = "Veuillez remplir se champ";
        result.style.color = "red";
        valide = false;
    }else{
        result.textContent = "";
    }
    if(!prenom.value) {
        resulta.textContent = "Veuillez remplir se champ";
        resulta.style.color = "red";
        valide = false;
    }else{
        resulta.textContent = "";
    }
    if(!email.value) {
        resultb.textContent = "Veuillez remplir se champ";
        resultb.style.color = "red";
        valide = false;
    }else{
        resultb.textContent = "";
    }
    if(!matricule.value) {
        result_d.textContent = "Veuillez remplir se champ";
        result_d.style.color = "red";
        valide = false;
    }else{
        result_d.textContent = "";
    }
    // if(!select.value) {
    //     result_select.textContent = "veuillez selectionner une option";
    //     result_select.style.color = "red";
    //     valide = false;
    // }else{
    //     result_select.textContent = "";
    // }
    if(!pwd.value) {
        result_pwd.textContent = "Veuillez remplir se champ";
        result_pwd.style.color = "red";
        valide = false;
    }else if(pwd.value.length < 8) { // ✅ correcttion de la condition pour vérifier la longueur du mot de passe
        result_pwd.textContent = "Le mot de passe doit contenir au moins 8 caractères";
        result_pwd.style.color = "red";
        valide = false;
    }else{
        result_pwd.textContent = "";
    }
    if(!cpwd.value) {
        result_cpwd.textContent = "Veuillez remplir se champ";
        result_cpwd.style.color = "red";
        valide = false;
    }else if(cpwd.value !== pwd.value) {
        result_cpwd.textContent = "Mot de passe nom confirmé";
        result_cpwd.style.color = "red";
        valide = false;
    }else{
        result_cpwd.textContent = "";
    }
    if(!code.value) {
        result_cp.textContent = "Veuillez remplir se champs";
        result_cp.style.color = "red";
        valide = false;
    }else{
        result_cp.textContent = "";
    }
    const admin = {
        nom: document.getElementById("nom").value.trim(),
        prenom: document.getElementById("prenom").value.trim(),
        email: document.getElementById("email").value.trim(),
        matricule: document.getElementById("matricule").value.trim(),
        // select: document.getElementById("select").value,
        pwd: document.getElementById("pwd").value
    }
    // souvegadé dans le navigateur
    localStorage.setItem("admin", JSON.stringify(admin));

    // j'envois les données javascript vers le serveur php

    fetch("inscription_admin.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(admin)
    })
  
    .then(res => res.text())// on trasnforme la réponse en  texte
    .then(response => {
        console.log("Réponse du serveur :" , response);
        if(response.includes("succès")){
            window.location.href = "terminer.html";
        } else {
            alert("Erreur: " + response);
        }
    })
    .catch(err => console.error("Erreur :", err));

     // ✅ redirection uniquement si tout est valide
    if (valide) {
        btn.disabled = true;
        btn.textContent = "Envoir en cours...";
        message.textContent = "✅ Inscription reussi avec succès !";
            window.location.href = "organisation.html";
    }
}
    
function profil(e) {
    //j'empeche le rechargement dans la page

    e.preventDefault();

    const nom = document.getElementById("nom").value;
    const prenom = document.getElementById("prenom").value;
    const email = document.getElementById("email").value;
    const matricule = document.getElementById("matricule").value;
    // const select = document.getElementById("select").value;
    //je souvegade dans l'URL

    localStorage.setItem("jim", nom);
    localStorage.setItem("prn", prenom);
    localStorage.setItem("mail", email);
    localStorage.setItem("jim_1", matricule);
    // localStorage.setItem("jim_2", select);
}


