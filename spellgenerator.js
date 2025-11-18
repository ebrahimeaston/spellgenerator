const spellArea = document.getElementById("spellArea");
const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const ingredientsList = document.querySelectorAll("#ingredientsList li");


function getRandomColor() {
return `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
Math.random() * 256
)}, ${Math.floor(Math.random() * 256)})`;
}


function generateSpell() {
let countdown = 3;
spellArea.textContent = countdown;


const interval = setInterval(() => {
countdown--;
if (countdown > 0) {
spellArea.textContent = countdown;
} else {
clearInterval(interval);


const randomIndex = Math.floor(Math.random() * ingredientsList.length);
const ingredient = ingredientsList[randomIndex].textContent;


spellArea.textContent = `✨ Your spell ingredient: ${ingredient}! ✨`;
spellArea.style.backgroundColor = getRandomColor();
}
}, 1000);
}


generateButton.addEventListener("click", generateSpell);


resetButton.addEventListener("click", () => {
spellArea.textContent = "Your spell will appear here...";
spellArea.style.backgroundColor = "white";
});