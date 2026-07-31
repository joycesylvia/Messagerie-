"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const nom     = document.getElementById("nom");
    const email   = document.getElementById("email");
    const message = document.getElementById("message");
    const btn     = document.getElementById("btn-envoyer");

    const err_nom     = document.getElementById("err_nom");
    const err_email   = document.getElementById("err_email");
    const err_message = document.getElementById("err_message");
    const msgSucces   = document.getElementById("msg-succes");

    btn.addEventListener("click", envoyer);

    function envoyer() {
        let valide = true;

        if (!nom.value.trim()) {
            err_nom.textContent = "Veuillez entrer votre nom.";
            valide = false;
        } else {
            err_nom.textContent = "";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim()) {
            err_email.textContent = "Veuillez entrer votre email.";
            valide = false;
        } else if (!emailRegex.test(email.value.trim())) {
            err_email.textContent = "Adresse email invalide.";
            valide = false;
        } else {
            err_email.textContent = "";
        }

        if (!message.value.trim()) {
            err_message.textContent = "Veuillez écrire votre message.";
            valide = false;
        } else if (message.value.trim().length < 10) {
            err_message.textContent = "Message trop court (minimum 10 caractères).";
            valide = false;
        } else {
            err_message.textContent = "";
        }

        if (valide) {
            btn.disabled = true;
            btn.textContent = "Envoi en cours...";
            setTimeout(() => {
                msgSucces.textContent = "✅ Message envoyé ! Nous vous répondrons rapidement.";
                nom.value     = "";
                email.value   = "";
                message.value = "";
                btn.disabled = false;
                btn.textContent = "Envoyer";
            }, 1500);
        }
    }

});