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

  /* ---- Hero circles follow the pointer very slightly (fine pointers only); labels stay put ---- */
  const orbs = mark && mark.querySelector(".orbs");
  if (orbs && !reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const hero = document.querySelector(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      orbs.style.translate = `${x * -12}px ${y * -12}px`;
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

  /* case v2 */
  const progress = document.querySelector(".progress");
  if (progress) {
    let tick = false;
    addEventListener("scroll", () => { if (tick) return; tick = true; requestAnimationFrame(() => { const d = document.documentElement; progress.style.transform = `scaleX(${d.scrollTop / Math.max(1, d.scrollHeight - innerHeight)})`; tick = false; }); }, { passive: true });
  }
  const article = document.querySelector(".case");
  if (article) {
    const set = (v) => { article.dataset.lens = v; document.querySelectorAll(".lens button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lens === v))); };
    let saved = "all"; try { saved = localStorage.getItem("lens") || "all"; } catch (e) { /* ignore */ }
    set(saved);
    document.querySelectorAll(".lens button").forEach((b) => b.addEventListener("click", () => { set(b.dataset.lens); try { localStorage.setItem("lens", b.dataset.lens); } catch (e) { /* ignore */ } }));
    const steps = document.querySelectorAll(".step"), scrs = document.querySelectorAll(".scr");
    if (steps.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const i = e.target.dataset.i; steps.forEach((s) => s.classList.toggle("on", s.dataset.i === i)); scrs.forEach((s) => s.classList.toggle("on", s.dataset.i === i)); } }), { rootMargin: "-45% 0px -45% 0px" });
      steps.forEach((s) => io.observe(s));
    }
  }
  const fbtns = document.querySelectorAll(".filters button");
  fbtns.forEach((b) => b.addEventListener("click", () => {
    fbtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    document.querySelectorAll(".index li").forEach((li) => { li.hidden = b.dataset.f !== "all" && !li.dataset.roles.split(" ").includes(b.dataset.f); });
  }));
})();
