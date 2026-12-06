const produits = [
  { nom: 'Clavier', prixHT: 250 },
  { nom: 'Souris', prixHT: 90 },
  { nom: 'Écran', prixHT: 1400 }
];

const etiquettes = document.querySelector("#etiquettes")

const noms = produits.map((produit) => produit.nom)

console.log(noms)

const produitsTTC = produits.map((produit) => {
  return {
    ...produit,
    prixTTC: produit.prixHT * 1.2
  }
})

console.log(produitsTTC)
console.log(produits)

const textes = produitsTTC.map((produit) => {
  return `${produit.nom} : ${produit.prixTTC} DH TTC`
})

console.log(textes);

textes.forEach((p) => {
  const li = document.createElement("li")
  li.textContent = p
  etiquettes.append(li)
})

const resu = produits.forEach((pr) => {
  return pr.nom
})

console.log(resu) // undefined htax foreach makansn3ox biha arr
