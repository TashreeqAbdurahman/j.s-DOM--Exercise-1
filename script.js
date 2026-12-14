const generateButton = document.getElementById("generateButton");
const resetButton = document.getElementById("resetButton");
const spellArea = document.getElementById("spellArea");
const ingredients = document.querySelectorAll("#ingredientsList li");
const defaultSpellText = spellArea.textContent;

let countdownInterval = null;

function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

generateButton.addEventListener("click", () => {
  clearInterval(countdownInterval);
  generateButton.disabled = true;
  let count = 3;
  spellArea.textContent = count;

  countdownInterval = setInterval(() => {
    count--;
    if (count > 0) {
      spellArea.textContent = count;
    } else {
      clearInterval(countdownInterval);
      countdownInterval = null;

      if (ingredients.length > 0) {
        const randomIndex = Math.floor(Math.random() * ingredients.length);
        const chosenSpell = ingredients[randomIndex].textContent.trim();
        spellArea.textContent = `✨ ${chosenSpell} ✨`;
        spellArea.style.backgroundColor = getRandomColor();
      }

      generateButton.disabled = false;
    }
  }, 1000);
});

resetButton.addEventListener("click", () => {
  clearInterval(countdownInterval);
  countdownInterval = null;
  generateButton.disabled = false;
  spellArea.textContent = defaultSpellText;
  spellArea.style.backgroundColor = "";
});