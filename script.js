const themeSwitch = document.getElementById("theme-switch");
const body = document.body;
const sun = document.getElementById("sun");
const moon = document.getElementById("moon");
// body.classList.add("dark-Theme");

themeSwitch.addEventListener("click", () => {
  const isLight = body.classList.toggle("light-Theme");
  body.classList.toggle("dark-Theme", !isLight);
  if (isLight) {
    sun.style.display = "none";
    moon.style.display = "inline";
  } else {
    sun.style.display = "inline";
    moon.style.display = "none";
  }
});

function validate() {
  const senderName = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const message = document.getElementById("message").value;

  if (senderName.trim().length < 2) {
    alert("Please enter at least 2 charachters");
    document.contactForm.name.focus();
    return false;
  }
  const emailPattern = /^\S+@\S+\.\S+$/;
  if (!emailPattern.test(email)) {
    alert("Please enter a valid email");
    document.contactForm.email.focus();
    return false;
  }
  const phonePattern = /^\+?[0-9\s()-]{7,20}$/;
  if (!phonePattern.test(phone)) {
    alert("Please enter a valid phone number");
    document.contactForm.phone.focus();
    return false;
  }
  if (message.trim().length < 2) {
    alert("Please enter at least 2 charachters");
    document.contactForm.message.focus();
    return false;
  }
  return true;
}
