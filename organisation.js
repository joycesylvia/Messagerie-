// // alert("hello jim !");


// let nom = document.getElementById("nom");
// let select = document.getElementById("select");
// // let location = document.getElementById("location");

// let res_nom = document.getElementById("res_nom");
// let res_select = document.getElementById("res_select");
// // let res_location = document.getElementById("res_location");

// function noe() {
//     let valide = true;
//     if(!nom.value) {
//         res_nom.textContent = "Champ obligatoire";
//         res_nom.style.color = "red";
//         valide = false;
//     }else{
//         res_nom.textContent = "";
//     }
//     if(!select.value) {
//         res_select.textContent = "Champ obligatoire";
//         res_select.style.color = "red";
//         valide = false;
//     }else{
//         res_select.textContent = "";
//     }
//     // if(!location.value) {
//     //     res_location.textContent = "Champ obligatoire";
//     //     res_location.style.color = "red";
//     // }else{
//     //     res_location.textContent = "";
//     // }
// }

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const nom      = document.getElementById("nom");
    const select   = document.getElementById("select");
    const location = document.getElementById("location");
    const email    = document.getElementById("email_org");
    const btn      = document.getElementById("btn");

    const res_nom      = document.getElementById("res_nom");
    const res_select   = document.getElementById("res_select");
    const res_location = document.getElementById("res_location");
    const res_email    = document.getElementById("res_email");

    btn.addEventListener("click", noe);

    function noe() {
        
        let valide = true; // ✅ réinitialisé à chaque clic

        if (!nom.value.trim()) {
            res_nom.textContent = "Ce champ est obligatoire.";
            res_nom.style.color = "red";
            valide = false;
        } else {
            res_nom.textContent = "";
        }

        if (!select.value) {
            res_select.textContent = "Veuillez choisir un type.";
            res_select.style.color = "red";
            valide = false;
        } else {
            res_select.textContent = "";
        }

        if (!location.value.trim()) {
            res_location.textContent = "Ce champ est obligatoire.";
            res_location.style.color = "red";
            valide = false;
        } else {
            res_location.textContent = "";
        }

        if (!email.value.trim()) {
            res_email.textContent = "Ce champ est obligatoire.";
            res_email.style.color = "red";
            valide = false;
        } else {
            res_email.textContent = "";
        }

        // ✅ redirection uniquement si tout est valide
        if (valide) {
            window.location.href = "terminer.html";
        }
    }

});



function continu(e) {
    e.preventDefault();

    let nom = document.getElementById("nom").value;
    let select = document.getElementById("select").value;
    let location = document.getElementById("location").value;
    let email_org = document.getElementById("email_org").value;

    localStorage.setItem("jim1", nom);
    localStorage.setItem("jim_2", select);
    localStorage.setItem("jim_3", location);
    localStorage.setItem("jim_4", email_org);

}
