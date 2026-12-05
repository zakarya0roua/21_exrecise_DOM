const message = document.querySelector("#message")
const compteur = document.querySelector("#compteur")
const envoyer = document.querySelector("#envoyer")


envoyer.disabled = true
message.addEventListener("input", () => {
    let numMessage = message.value.length
    compteur.classList.toggle("text-red-600", numMessage > 50)
    compteur.textContent = `${numMessage} / 50`

    if(message.value.trim() !== "" && numMessage <= 50){
        envoyer.disabled = false
    }else{
        envoyer.disabled = true
    }
})

/* 
En remplaçant input par change, le compteur ne se met plus
à jour à chaque frappe. Il se met à jour généralement 
lorsque l'utilisateur termine la modification et quitte le champ.
*/


// Exemple : ma3aykhdm hta tsali ktaba o tkliki bra itar 3ad 3aykhdm 

message.addEventListener("change", () => {
    console.log("zakarya")
})