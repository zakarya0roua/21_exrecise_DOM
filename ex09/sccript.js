const produits = [
  { id: 1, nom: 'Clavier', prix: 250, stock: 4 },
  { id: 2, nom: 'Souris', prix: 90, stock: 0 },
  { id: 3, nom: 'Écran', prix: 1400, stock: 2 }
];

// console.log(`le nom : ${produits[1].nom}, et prix : ${produits[1].prix} DH`);
const catalogue = document.querySelector("#catalogue")


function creerFiche(produit){
    const h2 = document.createElement("h2")
    const p = document.createElement("p")
    const article = document.createElement("article")
    const message = document.createElement("p")

    const {nom, prix, stock} = produit; // Destructuration

    message.classList.add("text-red-600", "text-[14px]", "text-center", "pt-2", "hidden")
    message.textContent = "Rupture"

    if(stock === 0) {
        message.classList.remove("hidden")
    }
    
    article.classList.add("border", "border-3", "border-gray-300", "p-4", "rounded-xl")
    
    h2.textContent = nom
    p.textContent = `${prix} DH`

    article.append(h2, p, message)
    
    return article

}
produits.forEach((produit) => catalogue.append(creerFiche(produit)))



