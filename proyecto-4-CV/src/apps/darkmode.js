export function initDarkMode(buttonId = "darkModeBtn") {
  const body = document.body;
  const darkModeBtn = document.getElementById(buttonId);

  body.classList.add("dark-mode");
  if (darkModeBtn) darkModeBtn.textContent = "☀️";

  function toggleDarkMode() {
    body.classList.toggle("dark-mode");
    darkModeBtn.textContent = body.classList.contains("dark-mode") ? "☀️" : "🌙";
  }

  if (darkModeBtn) {
    darkModeBtn.addEventListener("click", toggleDarkMode);
  }
}