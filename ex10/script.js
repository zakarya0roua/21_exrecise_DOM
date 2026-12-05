const go = document.querySelector("#go")
const zoneTeste = document.querySelector("#zoneTexte")
const zoneHtml = document.querySelector("#zoneHtml")


// const message = '<strong>Promo</strong> : -20 % sur les claviers';
const message = '<img src=x onerror="alert(1)">'

go.addEventListener("click", () => {
    zoneTeste.textContent = message
    zoneHtml.innerHTML = message
    zoneHtml.innerHTML += "Fin"
    console.log(zoneHtml)
})

// textContent : pour afficher du text en tout securite
// innerHTML : pour afficher du HTML controle et fiable


