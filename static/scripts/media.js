document.addEventListener("DOMContentLoaded", function () {
  var videos = document.querySelectorAll("video[data-lazy-video]");
  var mobile = window.matchMedia("(max-width: 768px)");

  videos.forEach(function (video) {
    function loadVideo() {
      if (mobile.matches) return;
      video.querySelectorAll("source[data-src]").forEach(function (source) {
        source.src = source.getAttribute("data-src");
        source.removeAttribute("data-src");
      });
      video.load();
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          loadVideo();
          observer.disconnect();
        }
      });
      observer.observe(video);
    } else {
      loadVideo();
    }
  });
});
