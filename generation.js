// alert("hello jim");

window.onload = function() {
    let valeur = localStorage.getItem("JIM DIESEL");
    let valeurq = localStorage.getItem("JIM");

    let nomElement = document.getElementById("nom");
    let pomElement = document.getElementById("prenon");


    if(nomElement && valeur){
        nomElement.textContent = valeur;
    }
    if(pomElement && valeurq){
        pomElement.textContent = valeurq;
    }
}