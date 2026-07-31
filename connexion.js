
let btn = document.getElementById("btn");

// btn.addEventListener("click",connexion);

function connecter() {
    let emails=document.getElementById("email").value.trim();
    let pwds=document.getElementById("pwd").value.trim();

    if(!emails||!pwds){
        alert("veuillez remplire le champs");
    }else{
        alert("connexion reusie");
    }

    if (!emails.includes("@")) {
         alert("Email invalide !");
        return;
    }

    const email = document.getElementById("email").value.trim();
    const pwd = document.getElementById("pwd").value;

    const admin = JSON.parse(localStorage.getItem("admin"));

    if (!admin) {
        alert("Aucun compte trouvé. Veuillez vous inscrire.");
        return;
    }
    if (admin.email === email && admin.pwd === pwd) {
        alert("Connexion réussie !");
        window.location.href = "tableau.html";
    } else {
        alert("Email ou mot de passe incorrect.");
    }

    // window.location.href = "dashboard.html";
}