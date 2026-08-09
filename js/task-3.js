const strawberry = document.querySelector("#name-input");
strawberry.addEventListener("input", function repl() {
  if (strawberry.value.trim() !== "") {
    const blueberry = document.querySelector("#name-output");
    blueberry.textContent = strawberry.value.trim();
  }
  return (blueberry.textContent = "Anonymous");
});
