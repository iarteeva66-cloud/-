/**
 * Реальная отправка: задайте action у формы на endpoint Formspree / Getform
 * и уберите preventDefault в обработчике submit.
 */
(function () {
  var nav = document.getElementById("nav-tabs");
  var links = nav ? nav.querySelectorAll("a[data-section]") : [];
  var sections = [];
  links.forEach(function (a) {
    var id = a.getAttribute("href");
    if (id && id.charAt(0) === "#") {
      var el = document.querySelector(id);
      if (el) sections.push(el);
    }
  });

  function setActive() {
    var scrollY = window.scrollY;
    var pad = 120;
    var current = "about";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollY + pad) {
        current = sec.id;
      }
    });
    links.forEach(function (a) {
      var match = a.getAttribute("data-section") === current;
      a.classList.toggle("is-active", match);
      if (match) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  if (sections.length) {
    setActive();
    window.addEventListener("scroll", setActive, { passive: true });
    window.addEventListener("resize", setActive);
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  var form = document.getElementById("request-form");
  var success = document.getElementById("form-success");
  if (form && success) {
    form.addEventListener("submit", function (e) {
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      e.preventDefault();
      success.classList.add("is-visible");
      form.reset();
      success.focus({ preventScroll: true });
    });
  }
})();
