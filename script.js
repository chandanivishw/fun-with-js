let modeChange = document.getElementById("mode");
// modeChange.setAttribute("class","change-mode")
modeChange.addEventListener("click", function () {
    document.body.classList.toggle("change-mode");
});

let changeBgCon = document.getElementsByClassName("changeBgCon");
let ChangBgColor = document.getElementById("changeBgBtn");
ChangBgColor.addEventListener("click", function () {
    changeBgCon[0].classList.toggle("highlight");
})

let factBtn = document.getElementById("fact-btn");
factBtn.addEventListener("mouseover", () => {
    alert("Your stomach gets a new lining every 3 days!");
})

let addDivBtn = document.getElementById("addDiv");
let addedDiv = document.getElementById("addedDiv");
addDivBtn.addEventListener("click", function () {
    let createDiv = document.createElement("div");
    createDiv.textContent = "Hello ,I am random div.";
    addedDiv.appendChild(createDiv);
    createDiv.setAttribute("class", "randomDivStyle");
}) 
