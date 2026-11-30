(() => {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function savedTheme() {
    try {
      return localStorage.getItem("theme");
    } catch (e) {
      return null;
    }
  }

  function applyTheme(isDark) {
    root.classList.toggle("dark", isDark);
    if (button) button.setAttribute("aria-pressed", String(isDark));
  }

  if (button) {
    button.addEventListener("click", () => {
      const isDark = !root.classList.contains("dark");
      applyTheme(isDark);
      try {
        localStorage.setItem("theme", isDark ? "dark" : "light");
      } catch (e) {
        /* storage blocked: the choice lasts for this page view only */
      }
    });
  }

  // Follow OS theme changes until the visitor picks a theme themselves.
  systemDark.addEventListener("change", (event) => {
    if (!savedTheme()) applyTheme(event.matches);
  });

  applyTheme(root.classList.contains("dark"));

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
