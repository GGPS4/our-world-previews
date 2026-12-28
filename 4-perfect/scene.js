(function () {
  var day = document.querySelector(".day"), morning = document.querySelector(".morning"), left = document.querySelector(".left"), under = document.querySelector(".under");
  var right = left.cloneNode(true); right.className = "half right"; right.setAttribute("aria-hidden", "true"); morning.append(right);
  var crack = document.querySelector(".crack"), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, queued;
  var ease = function (a, b, x) { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  var sides = [left, right].map(function (h) { return h.querySelectorAll("p"); });
  function run() {
    queued = 0;
    var s = -day.getBoundingClientRect().top / innerHeight, open = ease(-.35, .55, s), apart = ease(3.1, 3.9, s);
    morning.style.clipPath = open >= 1 ? "none" : "circle(" + open * 120 + "vmax at 50% 32%)";
    var show = [ease(.35, .6, s) * (1 - ease(1.05, 1.25, s)), ease(1.25, 1.5, s) * (1 - ease(2, 2.2, s)), ease(2.2, 2.4, s)];
    sides.forEach(function (ps) { ps.forEach(function (p, i) { p.style.opacity = show[i]; }); });
    crack.style.clipPath = "inset(0 0 " + (1 - ease(2.55, 3.1, s)) * 100 + "% 0)"; crack.style.opacity = s > 2.55 && s < 3.16 ? 1 : 0;
    left.style.transform = "translateX(" + -apart * 62 + "%) rotate(" + (calm ? 0 : -apart * 7) + "deg)";
    right.style.transform = "translateX(" + apart * 62 + "%) rotate(" + (calm ? 0 : apart * 7) + "deg)";
    morning.style.visibility = apart >= 1 ? "hidden" : "visible";
    under.style.opacity = ease(3.1, 3.5, s); under.style.setProperty("--s", ease(3.7, 4.2, s));
  }
  function ask() { if (!queued) queued = requestAnimationFrame(run); }
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); run();
})();
