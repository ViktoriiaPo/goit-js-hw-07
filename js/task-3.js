const strawberry = document.querySelector("#name-input");
const blueberry = document.querySelector("#name-output");
strawberry.addEventListener("input", function repl() {
  
  if (strawberry.value.trim() !== "") {
    blueberry.textContent = strawberry.value.trim();
  }
  else { blueberry.textContent = "Anonymous" }
}
;);
