(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const burger = document.getElementById("burger");
  const menu = document.getElementById("menu");
  const KEY = "amid-theme";

  // ---------- Kunduzgi / qorong'i rejim ----------
  const setTheme = (theme, remember = true) => {
    root.dataset.theme = theme;
    themeBtn.setAttribute("aria-pressed", theme === "dark");
    if (remember) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
  };

  themeBtn.setAttribute("aria-pressed", root.dataset.theme === "dark");
  themeBtn.addEventListener("click", () =>
    setTheme(root.dataset.theme === "dark" ? "light" : "dark")
  );

  // Foydalanuvchi o'zi tanlamagan bo'lsa, qurilma rejimiga ergashadi
  const mq = matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (err) {}
    if (!saved) setTheme(e.matches ? "dark" : "light", false);
  });

  // ---------- Mobil menyu ----------
  burger.addEventListener("click", () => menu.classList.toggle("open"));
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) menu.classList.remove("open");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") menu.classList.remove("open");
  });

  // ---------- Aktiv menyu havolasi (scroll bo'yicha) ----------
  const links = [...menu.querySelectorAll("a")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)
          );
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // ---------- Scroll bilan paydo bo'lish animatsiyasi ----------
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const items = document.querySelectorAll(".hero-text, .hero-visual, .logo-cell, .services-head, .card, .stat, .cta");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 4) * 80 + "ms";
      io.observe(el);
    });
  }

  // ---------- Navbar: scroll bo'lganda soya ----------
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();