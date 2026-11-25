const notes = document.querySelectorAll(".note")
const notess = document.getElementsByClassName("note")
const theme = document.getElementsByName("theme")
const lire = document.querySelector("#lire")
const p = document.createElement("p")

p.textContent = "Note D"
p.classList.add("note")

console.log(notes);
console.log(notess);
console.log(notes.length);
console.log(notess.length);

const surligner = document.querySelector("#surligner")

//   ---->>   nodeList  <<----

// surligner.addEventListener("click", () => {
//     notes.forEach((note) => {
//         note.classList.toggle("bg-yellow-200")
//     })
// })

//   ---->>   HTMLCollection  <<----

surligner.addEventListener("click", (event) => {
    event.preventDefault()
    for(let i = 0; i < notess.length; i++){
        notess[i].classList.toggle("bg-yellow-200")
    }   
})

lire.addEventListener("click", (event) => {
    event.preventDefault()

    for(let i = 0; i < theme.length; i++){
        if(theme[i].checked){
            console.log(theme[i].value)
        }
    }
})
