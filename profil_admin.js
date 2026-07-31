// alert("hello jim !");

// for(let i=0; i<localStorage.length; i++) {
//     let key = localStorage.key(i);
//     console.log(key + "="+ localStorage.getItem(key));
// }

window.onload = function() {

    //je recupère toute les valeur souvegadées dans L'URL

    let valeur1 = localStorage.getItem("jim");
    let valeur2 = localStorage.getItem("prn");
    let valeur3 = localStorage.getItem("mail");
    let valeur_4 = localStorage.getItem("jim_1");
    // let valeur_5 = localStorage.getItem("jim_2");

    //je verifi si les elements existent et si la valeur a été trouvée;

    let elment1 = document.getElementById("nom");
    let elment2= document.getElementById("prenom");
    let element3 = document.getElementById("email");
    let element_4 = document.getElementById("matricule");
    // let element_5 = document.getElementById("organisation");

    if(elment1 && valeur1) {
        elment1.textContent = valeur1;
    }
    if(elment2 && valeur2) {
        elment2.textContent = valeur2;
    }
    if(element3 && valeur3) {
        element3.textContent = valeur3;
    }
    if(element_4 && valeur_4) {
        element_4.textContent = valeur_4;
    }
    // if(element_5 && valeur_5) {
    //     element_5.textContent = valeur_5;
    // }
    let btn1 =document.getElementById("btn1");
    let btn2 = document.getElementById("btn2");

    btn1.addEventListener('click', continu);
    function continu() {
        // window.location.href = "tableau.html";
        window.location.href = "tableau.php";
    }
    btn2.addEventListener('click', org);
    function org() {
        window.location.href = "profil_org.html";
    }

    // Générer les initiales depuis le localStorage
    let initialesEl = document.getElementById("initiales");
    if (initialesEl) {
        let initiale1 = valeur1 ? valeur1.charAt(0).toUpperCase() : "?";
        let initiale2 = valeur2 ? valeur2.charAt(0).toUpperCase() : "?";
        initialesEl.textContent = initiale1 + initiale2;
    }
}