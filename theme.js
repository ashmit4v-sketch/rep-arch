/* ==========================================================================
   Theme Controller — Dynamic Light / Dark Mode with System Preference Sync
   ========================================================================== */
(function () {
  const STORAGE_KEY = "portfolio-theme";
  const root = document.documentElement;
  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredTheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function getEffectiveTheme() {
    return getStoredTheme() || (mediaQuery.matches ? "dark" : "light");
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch {
        // Ignore storage errors in restricted browsing contexts
      }
    }

    updateToggleButtons(theme);
  }

  function updateToggleButtons(theme) {
    const buttons = document.querySelectorAll("[data-theme-toggle]");
    const isDark = theme === "dark";

    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(isDark));
      button.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );

      const label = button.querySelector("[data-theme-label]");
      if (label) {
        label.textContent = isDark ? "Light Mode" : "Dark Mode";
      }
    });
  }

  // Apply stored preference immediately if present; otherwise follow system
  const initialStored = getStoredTheme();
  if (initialStored) {
    root.setAttribute("data-theme", initialStored);
  }

  function initThemeToggle() {
    updateToggleButtons(getEffectiveTheme());

    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () {
        const nextTheme = getEffectiveTheme() === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initThemeToggle);
  } else {
    initThemeToggle();
  }

  // Sync automatically if user changes OS theme while no manual override is saved
  mediaQuery.addEventListener("change", function (event) {
    if (!getStoredTheme()) {
      updateToggleButtons(event.matches ? "dark" : "light");
    }
  });
})();
