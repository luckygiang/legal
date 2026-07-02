// Minimal EN/VI toggle. No framework — just show/hide sections.
// Remembers choice in localStorage across pages.
(function () {
  const KEY = "pino-legal-lang";
  const params = new URLSearchParams(location.search);

  function apply(lang) {
    document.documentElement.setAttribute("lang", lang);
    document.querySelectorAll("section.lang").forEach((s) => {
      s.classList.toggle("active", s.dataset.lang === lang);
    });
    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    try {
      localStorage.setItem(KEY, lang);
    } catch (_) { /* private mode */ }
  }

  function initial() {
    const q = params.get("lang");
    if (q === "en" || q === "vi") return q;
    let stored = null;
    try {
      stored = localStorage.getItem(KEY);
    } catch (_) { /* ignore */ }
    if (stored === "en" || stored === "vi") return stored;
    return (navigator.language || "en").toLowerCase().startsWith("vi") ? "vi" : "en";
  }

  document.addEventListener("DOMContentLoaded", () => {
    apply(initial());
    document.querySelectorAll(".lang-toggle button").forEach((b) => {
      b.addEventListener("click", () => apply(b.dataset.lang));
    });
  });
})();
