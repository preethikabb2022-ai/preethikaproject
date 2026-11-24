/* Theme preference + front-end-only contact form demo */
(function () {
  "use strict";

  var root = document.documentElement;
  var themeKey = "preethika-portfolio-theme";

  function getSavedTheme() {
    try {
      var value = localStorage.getItem(themeKey);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function getPreferredTheme() {
    return getSavedTheme() || (
      window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light"
    );
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var button = document.getElementById("theme-toggle");
    if (!button) return;

    var isDark = theme === "dark";
    button.setAttribute("aria-pressed", String(isDark));
    button.querySelector("[data-label]").textContent = isDark ? "Light mode" : "Dark mode";
    button.querySelector("[data-icon]").textContent = isDark ? "☀" : "☾";
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getPreferredTheme());

    var themeButton = document.getElementById("theme-toggle");
    if (themeButton) {
      themeButton.addEventListener("click", function () {
        var nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(nextTheme);
        try {
          localStorage.setItem(themeKey, nextTheme);
        } catch (error) {
          /* The theme still works for this page if storage is unavailable. */
        }
      });
    }

    var form = document.getElementById("contact-form");
    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        var name = form.elements.name.value.trim();
        var status = document.getElementById("form-status");
        status.textContent = "Thanks" + (name ? ", " + name : "") +
          "! This is a demo form, so your message hasn't been sent.";
        form.reset();
      });
    }
  });
})();