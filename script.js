(function () {
  var root = document.documentElement;
  var els = document.querySelectorAll("[data-id]");
  var lang = "id";
  try { lang = localStorage.getItem("lang") || "id"; } catch (e) {}

  function setLang(l) {
    lang = l;
    root.lang = l;
    els.forEach(function (el) { el.textContent = el.getAttribute("data-" + l); });
    document.getElementById("lang").textContent = l === "id" ? "EN" : "ID";
    document.getElementById("lang").setAttribute("aria-label", l === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia");
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  function setTheme(t) {
    root.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
  }

  document.getElementById("lang").addEventListener("click", function () { setLang(lang === "id" ? "en" : "id"); });
  document.getElementById("theme").addEventListener("click", function () { setTheme(root.dataset.theme === "dark" ? "light" : "dark"); });

  var burger = document.getElementById("burger"), menu = document.getElementById("menu");
  function closeMenu() { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }
  burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  var links = menu.querySelectorAll("a");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
  }

  document.getElementById("yr").textContent = new Date().getFullYear();
  if (lang !== "id") setLang(lang);
})();
