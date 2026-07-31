
window.onload = function() {
    let valeur1 = localStorage.getItem("jim1");
    let valeur2 = localStorage.getItem("jim_2");
    let valeur3 = localStorage.getItem("jim_3");
    let valeur_3 = localStorage.getItem("jim_4");

    let element1 = document.getElementById("nom");
    let element2 = document.getElementById("organisation");
    let element3 = document.getElementById("localisation");
    let element_3 = document.getElementById("email");

    if(element1 && valeur1) {
        element1.textContent = valeur1;
    }
    if(element2 && valeur2) {
        element2.textContent = valeur2;
    }
    if(element3 && valeur3) {
        element3.textContent = valeur3;
    }
    if(element_3 && valeur_3) {
        element_3.textContent = valeur_3;
    }
    console.log(localStorage)
    let btn1 = document.getElementById("btn1");
    let btn2 = document.getElementById("btn2");

    btn2.addEventListener('click', tableau);
    btn1.addEventListener('click', admin);

    function admin() {
        window.location.href = "profil_admin.html";
    }

    function tableau() {
        // window.location.href = "tableau.html"; 
        window.location.href = "tableau.php";
    }

    let initiales = document.getElementById("initiales");
    if(initiales) {
        let initiales1 = valeur1 ? valeur1.charAt(0).toUpperCase() :"?";
        let initiales2 = valeur2 ? valeur2.charAt(0).toUpperCase() :"?";
        initiales.textContent = initiales1 + initiales2;
    }

}