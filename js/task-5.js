function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

const btn = document.querySelector(".change-color");
btn.addEventListener("click", function chang(event) {
  const maincolor = getRandomHexColor();
  const bod = document.querySelector("body");
  bod.style.backgroundColor = maincolor;
  const spa = document.querySelector(".color");
  spa.textContent = maincolor;
});
