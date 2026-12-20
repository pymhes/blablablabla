// Mozaik v2.1 — theme controller (no dependencies)
// Priority: URL preview override (?theme=light|dark) > saved manual choice > system preference > light.
(function () {
  var KEY = "makenai-theme";
  var root = document.documentElement;

  function readSaved() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "light" || v === "dark" ? v : null;
    } catch (e) {
      return null;
    }
  }

  // Preview-only hook used by the gallery to compare Light and Dark side by side.
  // It never writes to localStorage, so normal pages keep the saved preference.
  function forcedTheme() {
    try {
      var p = new URLSearchParams(window.location.search).get("theme");
      return p === "light" || p === "dark" ? p : null;
    } catch (e) {
      return null;
    }
  }

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
  }

  apply(forcedTheme() || readSaved() || systemTheme());

  function updateControls() {
    var isDark = root.getAttribute("data-theme") === "dark";
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      var btn = buttons[i];
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      var label = btn.querySelector("[data-theme-label]");
      if (label) label.textContent = isDark ? "Light" : "Dark";
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateControls();
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next);
        try {
          localStorage.setItem(KEY, next);
        } catch (e) {}
        updateControls();
      });
    }
  });

  // Follow system changes only while the user has not chosen manually and no preview override is active.
  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function (event) {
      if (!forcedTheme() && !readSaved()) {
        apply(event.matches ? "dark" : "light");
        updateControls();
      }
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else if (mq.addListener) mq.addListener(onChange);
  }
})();
