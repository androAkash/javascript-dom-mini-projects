let progress = 0
const progressBar = document.querySelector("#progressBar")
const progressText = document.querySelector("#progressText")

let interval = setInterval(() => {
    progress++;
    progressText.textContent = progress + "%"
    progressBar.style.width = progress + "%" 
    if (progress >= 100) {
        clearInterval(interval)
        setInterval(() => {
            document.querySelector("h3").textContent = "Downloaded"
            document.querySelector("#doneIcon").classList.add("show")
        }, 100);
    }
}, 50);