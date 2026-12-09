document.addEventListener("DOMContentLoaded", function () {
  var menu = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-navigation");
  var close = document.querySelector(".nav-close");

  if (!menu || !nav || !close) return;

  function setOpen(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.setAttribute("aria-hidden", String(!open && window.matchMedia("(max-width: 1024px)").matches));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  }

  menu.addEventListener("click", function () {
    setOpen(menu.getAttribute("aria-expanded") !== "true");
  });
  close.addEventListener("click", function () { setOpen(false); });
  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setOpen(false); });
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      menu.focus();
    }
  });
  window.addEventListener("resize", function () {
    if (!window.matchMedia("(max-width: 1024px)").matches) setOpen(false);
    else nav.setAttribute("aria-hidden", String(menu.getAttribute("aria-expanded") !== "true"));
  });

  nav.setAttribute("aria-hidden", String(window.matchMedia("(max-width: 1024px)").matches));
});
