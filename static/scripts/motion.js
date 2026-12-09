document.addEventListener("DOMContentLoaded", function () {
  var year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var targets = document.querySelectorAll(".quality-card, .class-card, .pricing-card, .community-card");
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach(function (target) {
    target.classList.add("motion-pending");
    observer.observe(target);
  });
});
