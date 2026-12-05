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
  /* ---- Project galleries: auto-discovered images + carousel controls ---- */
  const galleries = [...document.querySelectorAll('[data-gallery]')];
  if (galleries.length) {
    fetch('../assets/images/gallery-manifest.json', { cache: 'no-cache' })
      .then((response) => {
        if (!response.ok) throw new Error('Gallery manifest is not available yet.');
        return response.json();
      })
      .then((manifest) => galleries.forEach((gallery) => {
        const project = gallery.dataset.galleryProject;
        const track = gallery.querySelector('[data-gallery-track]');
        const dots = gallery.querySelector('[data-gallery-dots]');
        const prev = gallery.querySelector('[data-gallery-prev]');
        const next = gallery.querySelector('[data-gallery-next]');
        const toggle = gallery.querySelector('[data-gallery-toggle]');
        const images = Array.isArray(manifest[project]) ? manifest[project] : [];

        track.replaceChildren();
        dots.replaceChildren();
        if (!images.length) {
          gallery.closest('.project-gallery')?.setAttribute('hidden', '');
          return;
        }

        images.forEach((src, i) => {
          const slide = document.createElement('div');
          slide.className = 'gallery-slide';
          slide.setAttribute('role', 'group');
          slide.setAttribute('aria-roledescription', 'slide');
          slide.setAttribute('aria-label', `Image ${i + 1} of ${images.length}`);
          const img = document.createElement('img');
          img.src = src;
          img.alt = `${project.replaceAll('-', ' ')} project gallery image ${i + 1}`;
          img.loading = i === 0 ? 'eager' : 'lazy';
          img.decoding = 'async';
          slide.append(img);
          track.append(slide);
        });

        const slides = [...track.children];
        let index = 0, timer = null, paused = reduce, userPaused = reduce;
        const go = (n) => {
          index = (n + slides.length) % slides.length;
          track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
          [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
          slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== index)));
        };
        slides.forEach((slide, i) => {
          const dot = document.createElement('button');
          dot.type = 'button'; dot.className = 'gallery-dot';
          dot.setAttribute('aria-label', `Show image ${i + 1} of ${slides.length}`);
          dot.setAttribute('aria-current', String(i === 0));
          dot.addEventListener('click', () => { go(i); restart(); });
          dots.append(dot);
        });
        const stop = () => { if (timer) clearInterval(timer); timer = null; };
        const start = () => { stop(); if (!paused && slides.length > 1) timer = setInterval(() => go(index + 1), 5000); };
        const restart = () => { if (!userPaused) { paused = false; start(); } };
        const setPaused = (value) => {
          paused = value; userPaused = value;
          toggle.textContent = value ? 'Play' : 'Pause';
          toggle.setAttribute('aria-label', value ? 'Start automatic slideshow' : 'Pause automatic slideshow');
          toggle.setAttribute('aria-pressed', String(value));
          value ? stop() : start();
        };
        prev.addEventListener('click', () => { go(index - 1); restart(); });
        next.addEventListener('click', () => { go(index + 1); restart(); });
        toggle.addEventListener('click', () => setPaused(!paused));
        let scrollTimer;
        track.addEventListener('scroll', () => {
          clearTimeout(scrollTimer);
          scrollTimer = setTimeout(() => {
            const center = track.scrollLeft + track.clientWidth / 2;
            let best = 0, distance = Infinity;
            slides.forEach((slide, i) => {
              const d = Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center);
              if (d < distance) { best = i; distance = d; }
            });
            index = best;
            [...dots.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
          }, 90);
        }, { passive: true });
        gallery.addEventListener('keydown', (event) => {
          if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); restart(); }
          if (event.key === 'ArrowRight') { event.preventDefault(); go(index + 1); restart(); }
        });
        gallery.addEventListener('mouseenter', stop);
        gallery.addEventListener('mouseleave', start);
        gallery.addEventListener('focusin', stop);
        gallery.addEventListener('focusout', start);
        document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
        if ('IntersectionObserver' in window) {
          const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? start() : stop(), { threshold: .15 });
          observer.observe(gallery);
        }
        go(0); start();
      }))
      .catch((error) => {
        console.info(error.message, 'Run "npm run build" to generate it locally; Vercel runs this during deployment.');
      });
  }


  // ProjectBist opens with a short read-only and privacy notice.
  const privacyDialog = document.querySelector('#projectbist-privacy-dialog');
  if (privacyDialog) {
    const closePrivacyDialog = privacyDialog.querySelector('[data-privacy-dialog-close]');
    closePrivacyDialog?.addEventListener('click', () => privacyDialog.close());
    if (typeof privacyDialog.showModal === 'function') {
      privacyDialog.showModal();
    } else {
      privacyDialog.setAttribute('open', '');
    }
  }

})();
