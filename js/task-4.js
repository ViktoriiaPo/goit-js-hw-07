const form1 = document.querySelector(".login-form");
form1.addEventListener("submit", function send(event) {
  event.preventDefault();
  const form = event.target;
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value.trim();
  const obj = {};

  if (email === "" || password === "") {
    alert("All form fields must be filled in");
  } else {
    obj.email = email;
    obj.password = password;
    console.log(obj);
    form.reset();
  }
});
