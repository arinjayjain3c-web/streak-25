const btn = document.getElementById("themeToggle");

btn.addEventListener("click", () => {
  document.body.classList.toggle("bg-light");
  document.body.classList.toggle("bg-dark");
  document.body.classList.toggle("text-light");

  if (btn.innerText.includes("Dark")) {
    btn.innerText = "☀️ Light Mode";
    btn.classList.remove("btn-outline-light");
    btn.classList.add("btn-outline-warning");
  } else {
    btn.innerText = "🌙 Dark Mode";
    btn.classList.remove("btn-outline-warning");
    btn.classList.add("btn-outline-light");
  }
});
