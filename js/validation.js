function verifier(champ, message) {
    

 document.querySelector(`#err-${champ.id}`).textContent = message;

 champ.setAttribute("aria-invalid", message ? "true" : "false");

 return message === "";

}

const connexion=document.getElementById("connexion");
const inscription=document.getElementById("inscription");

const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const pswRegex=/^(?=.*\d).{8,}$/;

if(connexion){
    connexion.addEventListener("submit",function(e){
        e.preventDefault();

        const email=document.getElementById("email");
        const motdepasse=document.getElementById("motdepasse");

        const emailValide=verifier(email,
            emailRegex.test(email.value.trim())?"":"Adresse e-mail invalide"
        );

        const mdpsValide=verifier(motdepasse,
            pswRegex.test(motdepasse.value.trim())?"":"8 caractères minimum, dont un chiffre"
        );
        if(emailValide && mdpsValide){
            window.location.href="dashboard.html";
        }

    })
}
if(inscription){
    inscription.addEventListener("submit",function(e){
        e.preventDefault();
        
        const nom=document.getElementById("nom");
        const email=document.getElementById("email");
        const mdpss=document.getElementById("motdepasse");
        const confirmation=document.getElementById("confirmation");

        const nomValide=verifier(nom,
            nom.value.trim().length>=2?"":"Le nom doit contenir au moins 2 caractères"

        );
        const emailValide=verifier(email,
            emailRegex.test(email.value.trim())?"":"Adresse e-mail invalide"
        );
        const mdpssValide=verifier(mdpss,
            pswRegex.test(mdpss.value.trim())?"":"8 caractères minimum, dont un chiffre"
        );
        const confirmValide=verifier(confirmation,
            confirmation.value===mdpss.value?"":"Les mots de passe ne correspondent pas"
        );
        if(nomValide && emailValide && mdpssValide && confirmValide){
            window.location.href="dashboard.html";
        }
    })
}
