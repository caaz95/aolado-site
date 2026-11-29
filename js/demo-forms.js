(function () {
  document.querySelectorAll("[data-demo-form]").forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var ok = form.querySelector(".form-ok");
      if (ok) ok.classList.add("is-visible");
      form.querySelectorAll("input, select, textarea, button[type='submit']").forEach(function (el) {
        el.disabled = true;
      });
    });
  });
})();
