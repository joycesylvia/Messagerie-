

let nom = document.getElementById("nom");
let prenom = document.getElementById("prenom");
let niveau = document.getElementById("niveau");
let email = document.getElementById("email");
let pwd = document.getElementById("pwd");


let result = document.getElementById("result");
let resulta = document.getElementById("resulta");
let resultb = document.getElementById("resultb");
let resultc = document.getElementById("resultc");
let result_pwd = document.getElementById("result_pwd");


function envoyer() {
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
    if(!niveau.value) {
        resultb.textContent = "Veuillez remplir se champ"
        resultb.style.color = "red";
        valide = false;
    }else{
        resultb.textContent = "";
    }
    if(!email.value) {
        resultc.textContent = "Veuillez remplir se champ";
        resultc.style.color = "red";
        valide = false;
    }else{
        resultc.textContent = "";
    }
    if(!pwd.value){
        result_pwd.textContent = "Veuillez remplir se champ";
        result_pwd.style.color = "red";
        valide = false;
    }else{
        result_pwd.textContent = "";
    }

    // if(valide) {
    //     btn.disabled = true;
    //         btn.textContent = "Envoi en cours...";
    //         setTimeout(() => {
    //             msgSucces.textContent = "✅ Inscription réussie !";
    //             msgSucces.style.color = "blue";
    //             btn.disabled = false;
    //             btn.textContent = "Envoyer";
    //             // window.location.href = "connexion.html";
    //         }, 1500);
    // }

    if(valide) {
        // document.getElementById("admin").submit();
        // localStorage.setItem("notification","nouveau message !");
        Notification.requestPermission().then(permissions =>{
        if(permissions === "granted") {
            new Notification("Inscription réussie !",{
                // body: "bienvenue " + prenom.value + " " + nom.value,
                body: "bienvenue dans le site",
            })
        }
        document.getElementById("admin").submit();
    });
    }
    // Notification.requestPermission().then(Permissions =>{
    //     if(permissions === "granted") {
    //         console.log("permission accordée");
    //     }
    // });
}    