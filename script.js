let btn = document.getElementById("darkBtn");

if (localStorage.getItem("color") === "dark") {
  document.body.classList.add("dark");
  btn.textContent = "LIGHT";
} else {
  btn.textContent = "DARK";
}

btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("color", "dark");
    btn.textContent = "LIGHT";
  } else {
    localStorage.setItem("color", "light");
    btn.textContent = "DARK";
  }
});
