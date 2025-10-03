const root = document.documentElement;
      const themeToggle = document.getElementById("themeToggle");
      const themeIcon = document.getElementById("themeIcon");

      function setIcon(isDark) {
        themeIcon.innerHTML = isDark
          ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>'
          : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1M4.2 4.2l.7.7M19.1 19.1l.7.7M1 12h1m20 0h1M4.2 19.8l.7-.7M19.1 4.9l.7-.7M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>';
      }

      function applyTheme(dark) {
        if (dark) root.classList.add("dark");
        else root.classList.remove("dark");
        setIcon(dark);
      }

      (function () {
        const saved = localStorage.getItem("theme");
        if (saved === "dark") applyTheme(true);
        else if (saved === "light") applyTheme(false);
        else applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches);
      })();

      themeToggle.addEventListener("click", () => {
        const isDark = root.classList.toggle("dark");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        setIcon(isDark);
      });

      const mobileBtn = document.getElementById("mobileMenuBtn");
      const mobileMenu = document.getElementById("mobileMenu");
      mobileBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });
      mobileMenu.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => mobileMenu.classList.add("hidden"))
      );