/* Abas fixas do cardápio: destaca a categoria visível e mantém a aba ativa à vista no celular. */
(function () {
  var tabs = document.querySelectorAll(".cat-tabs a[href^='#']");
  if (!tabs.length || !("IntersectionObserver" in window)) return;
  var map = {};
  tabs.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  var current = null;
  function activate(id) {
    if (current === id || !map[id]) return;
    current = id;
    tabs.forEach(function (a) {
      var on = a === map[id];
      a.classList.toggle("is-active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
    var bar = map[id].parentElement;
    if (bar && bar.scrollWidth > bar.clientWidth) {
      bar.scrollTo({ left: map[id].offsetLeft - 16, behavior: "smooth" });
    }
  }
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) activate(e.target.id); });
  }, { rootMargin: "-40% 0px -55% 0px" });
  Object.keys(map).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) obs.observe(el);
  });
  activate(Object.keys(map)[0]);
})();
