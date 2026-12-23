/*
 * Cross-Roads motion layer — parallax heroes, scroll reveals, compact navbar.
 *
 *   [data-cr-speed="0.4"]  layer drifts at 40% of the hero's scroll offset
 *   [data-cr-zoom="0.12"]  layer also scales up 12% as the hero scrolls away
 *   [data-cr-forward]      layer only drifts as the hero scrolls up and away
 *                          (never the other way) - for photo cut-outs
 *   .cr-reveal             fades/slides in when it enters the viewport
 *
 * Everything is off for visitors who ask their device for reduced motion.
 * State is kept in data- attributes on <html> (not classes), because the
 * server owns <html class> for theming.
 * Call window.crParallax.refresh() after new content is added.
 */
(function () {
  "use strict";
  if (window.crParallax) return;

  var root = document.documentElement;
  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var layers = [];
  var observer = null;
  var ticking = false;

  function reduced() { return !!(reduceQuery && reduceQuery.matches); }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  function update() {
    ticking = false;
    root.setAttribute("data-cr-scrolled", window.scrollY > 40 ? "true" : "false");

    if (reduced()) return;
    var vh = window.innerHeight;

    for (var i = 0; i < layers.length; i++) {
      var el = layers[i];
      var hero = el.parentNode && el.parentNode.parentNode; /* .cr-hero-layers -> .cr-hero */
      if (!hero || !hero.getBoundingClientRect) continue;
      var r = hero.getBoundingClientRect();
      if (r.height === 0 || r.bottom < -50 || r.top > vh + 50) continue; /* hidden or off-screen */

      /* 0 when the hero is centred in the viewport (or at the very top). */
      var offset = Math.min(vh / 2 - (r.top + r.height / 2), -r.top);
      var speed = parseFloat(el.getAttribute("data-cr-speed")) || 0;
      var limit = r.height * 0.18;
      var y = clamp(offset * speed * 0.5, -limit, limit);
      if (y < 0 && el.hasAttribute("data-cr-forward")) y = 0;

      var zoom = parseFloat(el.getAttribute("data-cr-zoom")) || 0;
      var scale = zoom ? 1 + zoom * clamp(-r.top / r.height, 0, 1) : 1;

      el.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)" +
                           (zoom ? " scale(" + scale.toFixed(4) + ")" : "");
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  function reveal(el) { el.setAttribute("data-cr-visible", "true"); }

  function scanReveals() {
    var items = document.querySelectorAll(".cr-reveal:not([data-cr-visible])");
    for (var i = 0; i < items.length; i++) {
      if (observer) observer.observe(items[i]);
      else reveal(items[i]);
    }
  }

  function refresh() {
    layers = Array.prototype.slice.call(document.querySelectorAll("[data-cr-speed]"));
    if (reduced()) {
      for (var i = 0; i < layers.length; i++) layers[i].style.transform = "";
    }
    scanReveals();
    requestUpdate();
  }

  function init() {
    if (!reduced() && "IntersectionObserver" in window) {
      root.setAttribute("data-cr-motion", "on");
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    if (reduceQuery && reduceQuery.addEventListener)
      reduceQuery.addEventListener("change", function () { location.reload(); });

    refresh();
  }

  window.crParallax = { refresh: refresh };

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else
    init();
})();
