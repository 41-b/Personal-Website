const themeIcon = document.getElementById("themeIcon");
themeIcon.addEventListener("click", () => {
  if (themeIcon.textContent == "☀️") {
    document.body.classList = "light-Theme";
    themeIcon.textContent = "🌙";
  } else {
    document.body.classList = "dark-Theme";
    themeIcon.textContent = "☀️";
  }
});
