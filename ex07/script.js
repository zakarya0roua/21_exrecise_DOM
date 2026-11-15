const courses = ['Pain', 'Lait', 'Œufs', 'Tomates'];
courses.push("Café")

console.log(courses[0])
console.log(courses[courses.length -1])
console.log(courses.length)

const total = document.querySelector("#total")
const liste = document.querySelector("#liste")

total.append(courses.length)

// for(let i = 0; i < courses.length; i++){
//     const li = document.createElement("li")
//     li.textContent = `${i+1}. ${courses[i]}`
//     liste.appendChild(li)
// }

courses.forEach((course, index) => {
    const li = document.createElement("li")
    index += 1
    li.textContent = `${index}. ${course}`
    liste.appendChild(li)
})
