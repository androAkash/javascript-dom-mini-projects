const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

let form = document.querySelector(".form-content")
let emailForm = document.querySelector("#email")
let passwordForm = document.querySelector("#password")
let emailError = document.querySelector("#email-error")
let passwordError = document.querySelector("#password-error")
form.addEventListener("submit", (event) => {
    event.preventDefault()
    let formIsValid = true

    let emailAns = emailRegex.test(emailForm.value)
    let passwordAns = passwordRegex.test(passwordForm.value)

    if (!emailAns) {
        emailError.textContent = "Email is invalid"
        emailError.style.display = "initial"

        formIsValid = false
    } else {
        emailError.textContent = ""
        emailError.style.display = "none"
    }
    if (!passwordAns) {
        passwordError.textContent = "Password is invalid";
        passwordError.style.display = "initial";
        formIsValid = false;
    } else {
        passwordError.textContent = "";
        passwordError.style.display = "none";
    }

    if (formIsValid) {
        alert("Form submittd successfuly")
        form.reset()
    }
})