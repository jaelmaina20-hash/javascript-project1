const form = document.getElementById("userForm")
const nameInput = document.getElementById("userName")
const ageInput = document.getElementById("userAge")
const output = document.getElementById("output")
const wishes = document.getElementById("wishes")

form.addEventListener("submit", e => {
    e.preventDefault()
    const name = nameInput.value
    const age = ageInput.value
    localStorage.setItem("userName", name)
    localStorage.setItem("userAge", age)
    displayContent(name, age)
})

function displayContent(name, age) {
    const months = age * 12
    const adult = age >= 18 ? "You can access adult content" : "You are too young for adult content"
    output.innerHTML = `Happy Birthday, ${name}!<br>You are ${age} years old (${months} months).<br>${adult}`
    const messages = [
        "Wishing you endless joy today!",
        "Hope your birthday is as amazing as you are",
        "Cheers to more adventures ahead",
        "Happy Birthday, superstar!",
        "May your year be full of blessings"
    ]
    wishes.innerHTML = ""
    for (let i = 0; i < messages.length; i++) {
        const p = document.createElement("p")
        p.textContent = messages[i]
        wishes.appendChild(p)
    }
}
