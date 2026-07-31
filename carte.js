

window.onload = function() {

    let valeur = localStorage.getItem("JIM DIESEL");//récupère la valeur stocké localement

    let valeure = localStorage.getItem("JIM");//récupère la valeur stocké localement

    let valeures = localStorage.getItem("JIM1");//récupère la valeur stocké localement
    let valeuresi = localStorage.getItem("JIM2");//récupère la valeur stocké localement
    // let valeuresiy = localStorage.getItem("JIM3");//récupère la valeur stocké localement

    let element =  document.getElementById("nom");//vérifie si l'élément existe et si une valeur a été trouvée

    let elementi =  document.getElementById("na");//vérifie si l'élément existe et si une valeur a été trouvée

    // let elementiy =  document.getElementById("matricule");//vérifie si l'élément existe et si une valeur a été trouvée

    let elements =  document.getElementById("prenom");//vérifie si l'élément existe et si une valeur a été trouvée
    let elementse =  document.getElementById("naissace");//vérifie si l'élément existe et si une valeur a été trouvée



    if(element && valeur){
        element.textContent = valeur;
    }
    if(elements && valeure){
        elements.textContent = valeure;
    }
    if(elementse && valeures){
        elementse.textContent = valeures;
    }
    if(elementi && valeuresi){
        elementi.textContent = valeuresi;
    }
    // if(elementiy && valeuresiy){
    //     elementiy.textContent = valeuresiy;
    // }

    const image = localStorage.getItem("image_carte");
    if(image) {
        document.getElementById("photo_carte").src = image;
    }else{
        alert("Aucune image trouvée ! veuillez revenir à la pge précédente.");
    }
 
}