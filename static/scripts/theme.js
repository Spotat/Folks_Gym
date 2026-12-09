document.addEventListener("DOMContentLoaded", function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll(".theme-toggle");
  var storedTheme = null;

  try {
    storedTheme = window.localStorage.getItem("folks-gym-theme");
  } catch (error) {
    storedTheme = null;
  }

  if (storedTheme === "light" || storedTheme === "dark") {
    root.setAttribute("data-theme", storedTheme);
  }

  function updateButtons() {
    var isLight = root.getAttribute("data-theme") === "light";
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isLight));
      button.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
      button.innerHTML = isLight
        ? '<i class="fa-solid fa-moon" aria-hidden="true"></i><span>Dark mode</span>'
        : '<i class="fa-solid fa-sun" aria-hidden="true"></i><span>Light mode</span>';
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", nextTheme);
      try {
        window.localStorage.setItem("folks-gym-theme", nextTheme);
      } catch (error) {
        // The toggle still works for this page when storage is unavailable.
      }
      updateButtons();
    });
  });

  updateButtons();
});
