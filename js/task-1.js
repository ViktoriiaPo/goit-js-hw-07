const coconut = document.querySelector("#categories");
const apple = coconut.querySelectorAll(".item");
let total = 0;
apple.forEach((element) => {
  total += 1;
  return total;
});
console.log(`Number of categories: ${total}`);

apple.forEach((element) => {
  const banana = element.querySelector("h2");
  console.log(`Category: ${banana.textContent}`);

  const pear = element.querySelector("ul");
  const bbb = pear.querySelectorAll("li");
  console.log(`Elements: ${bbb.length}`);
});
