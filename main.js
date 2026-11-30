/* Samuel Adepoju portfolio: small, dependency-free enhancements. */
(() => {
  const root = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Theme toggle (remembers choice, respects system setting) ---- */
  const themeBtn = document.querySelector(".theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const applyTheme = (theme, save) => {
    root.dataset.theme = theme;
    const dark = theme === "dark";
    themeBtn.setAttribute("aria-pressed", String(dark));
    themeBtn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    if (metaTheme) metaTheme.content = dark ? "#14130F" : "#F5F2EB";
    if (save) { try { localStorage.setItem("theme", theme); } catch (e) { /* storage unavailable */ } }
  };
  applyTheme(root.dataset.theme || "light", false);
  themeBtn.addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

  /* ---- Mobile menu ---- */
  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");
  const setMenu = (open) => {
    menu.dataset.open = String(open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(menu.dataset.open !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.dataset.open === "true") { setMenu(false); menuBtn.focus(); } });

  /* ---- Hero mark: discipline links light up their circle ---- */
  const mark = document.querySelector(".mark");
  if (mark) document.querySelectorAll("[data-mark]").forEach((link) => {
    const on = () => (mark.dataset.focus = link.dataset.mark);
    const off = () => (mark.dataset.focus = "0");
    link.addEventListener("mouseenter", on); link.addEventListener("focus", on);
    link.addEventListener("mouseleave", off); link.addEventListener("blur", off);
  });

  /* ---- Hero mark follows the pointer very slightly (fine pointers only) ---- */
  if (mark && !reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const hero = document.querySelector(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      mark.style.translate = `${x * -16}px ${y * -16}px`;
    });
  }

  /* ---- Contact form: opens the visitor's email app with a tidy message.
         No server or paid service needed. Without JS the form still posts to mailto. ---- */
  const form = document.getElementById("contact-form");
  const status = form && form.querySelector(".status");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const to = form.getAttribute("action").replace("mailto:", "");
    const subject = encodeURIComponent(`Portfolio enquiry from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\nFrom: ${d.get("name")} (${d.get("email")})`);
    location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    status.textContent = "Your email app should open with the message ready to send.";
  });

  const yr = document.getElementById("year"); if (yr) yr.textContent = new Date().getFullYear();
})();
