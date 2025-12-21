let btn = document.getElementById("darkBtn");
let modeText = document.getElementById("switchMode");

if (localStorage.getItem("color") === "dark") {
  document.body.classList.add("dark");
  modeText.textContent = "LIGHT";
} else {
  modeText.textContent = "DARK";
}

btn.addEventListener("click", function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("color", "dark");
    modeText.textContent = "LIGHT";
  } else {
    localStorage.setItem("color", "light");
    modeText.textContent = "DARK";
  }
});

// BREAAAAAAAAAAAAAAAAK
