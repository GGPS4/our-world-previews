(function () {
  var grid = document.querySelector(".grid"), phone = matchMedia("(max-width: 800px)");
  function deal() { // a real month behind the cover and button: the dates they cover are simply hidden
    grid.querySelectorAll(".cell").forEach(function (c) { c.remove(); });
    var rows = phone.matches ? 6 : 5, i = 0;
    for (var r = 0; r < rows; r++) for (var c = 0; c < 7; c++) {
      var hid = phone.matches ? (r < 4 && c > 0 && c < 6) || r > 3 : c < 3 || ((r === 2 || r === 3) && c > 3);
      if (hid) continue;
      var d = document.createElement("span"), n = r * 7 + c - 2; // the 1st is a Wednesday, matching the torn pages
      d.className = "cell" + (c === 0 || c === 6 ? " red" : ""); d.setAttribute("aria-hidden", "true");
      d.style.cssText = "grid-area:" + (r + 1) + "/" + (c + 1) + ";--i:" + i++;
      d.textContent = n > 0 && n <= 31 ? n : ""; grid.append(d);
    }
  }
  deal(); phone.addEventListener("change", deal);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var stack = document.querySelector(".stack"), sheets = [].slice.call(document.querySelectorAll(".sheet")), queued;
  sheets.forEach(function (s, i) { s.style.zIndex = sheets.length - i; });
  function tear() {
    queued = 0;
    var q = -stack.getBoundingClientRect().top / (innerHeight * .8);
    sheets.forEach(function (s, i) {
      if (i === sheets.length - 1) return;
      var p = Math.min(1, Math.max(0, (q - i - .45) / .55)), e = p * p, side = i % 2 ? 1 : -1;
      s.style.transform = p ? "translate(" + side * e * 18 + "%," + -e * 125 + "%) rotateX(" + Math.sin(p * 3.14) * 28 + "deg) rotate(" + side * e * 16 + "deg)" : "none";
      s.style.visibility = p === 1 ? "hidden" : "visible";
    });
  }
  function ask() { if (!queued) queued = requestAnimationFrame(tear); }
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); tear();
})();
