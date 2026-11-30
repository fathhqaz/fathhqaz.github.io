/* Fatih Arzaq — portfolio interactions (vanilla JS) */

(function () {
  "use strict";

  /* ----- Year ----- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ----- Mobile nav ----- */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  function closeNav() {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Buka menu");
    navMenu.classList.remove("open");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Buka menu" : "Tutup menu");
      navMenu.classList.toggle("open", !isOpen);
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  /* ----- Theme toggle ----- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle && themeToggle.querySelector(".theme-icon");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (!themeToggle || !themeIcon) return;
    const isLight = theme === "light";
    themeIcon.textContent = isLight ? "☀" : "☾";
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Ganti tema gelap" : "Ganti tema terang"
    );
  }

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("fa-theme");
  } catch (error) {
    /* localStorage bisa diblokir; abaikan */
  }
  applyTheme(savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("fa-theme", next);
      } catch (error) {
        /* abaikan */
      }
    });
  }

  /* ----- Reveal on scroll ----- */
  const reveals = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) {
      el.classList.add("visible");
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ----- Copy email ----- */
  const copyBtn = document.getElementById("copyEmail");

  if (copyBtn) {
    copyBtn.addEventListener("click", async function () {
      const email = copyBtn.dataset.email || "";
      const original = "Salin";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Tersalin ✓";
      } catch (error) {
        copyBtn.textContent = "Gagal";
      }
      window.setTimeout(function () {
        copyBtn.textContent = original;
      }, 1800);
    });
  }
})();
