/* Theme switching. Loaded in <head> so a saved theme applies before first paint.
   The themes come from _data/themes.yml, via data-cr-themes ("id:mode,id:mode"). */
(function () {
  "use strict";
  var KEY = "cr-theme";
  var root = document.documentElement;
  var modes = {};
  (root.getAttribute("data-cr-themes") || "").split(",").forEach(function (pair) {
    var p = pair.split(":");
    modes[p[0]] = p[1];
  });

  function current() { return root.className.replace("cr-theme-", ""); }

  function apply(id) {
    if (!Object.prototype.hasOwnProperty.call(modes, id)) return;
    root.className = "cr-theme-" + id;
    root.setAttribute("data-bs-theme", modes[id]);
  }

  try { apply(localStorage.getItem(KEY)); } catch (e) { /* storage blocked: keep default */ }

  document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll("[data-cr-theme]");
    function mark() {
      buttons.forEach(function (b) {
        var on = b.getAttribute("data-cr-theme") === current();
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-cr-theme");
        apply(id);
        mark();
        try { localStorage.setItem(KEY, id); } catch (e) { /* not remembered */ }
      });
    });
    mark();

    /* Close the phone menu after tapping a link to a spot on the same page. */
    document.querySelectorAll("#nav .nav-link").forEach(function (a) {
      a.addEventListener("click", function () {
        var nav = document.getElementById("nav");
        if (nav.classList.contains("show")) window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      });
    });
  });
})();
