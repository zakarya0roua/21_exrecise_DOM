const ajouter = document.querySelector("#ajouter")
const notes = document.querySelector("#notes")

let X = 0;
ajouter.addEventListener("click", () => {
    X++;
    const li = document.createElement("li")
    console.log(li)
    li.textContent = `Note n° ${X}`
    li.classList.add("p-2", "bg-yellow-100", "rounded")
    notes.appendChild(li) // kat9bl 3a element wahd o makat9blx text
    // notes.append(li)  // kat9bl bzaf element et hta text
    console.log(li)

})



