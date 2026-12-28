(function () {
  var cv = document.querySelector("canvas"), g = cv.getContext("2d"), fly = document.querySelector(".fly");
  var gate = document.querySelector(".gate"), cover = gate.querySelector(".cover"), cta = gate.querySelector(".cta");
  var beats = [].slice.call(document.querySelectorAll(".beat")), calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W, H, D, sun0, stars = [], last = -1;
  var clamp = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var ease = function (a, b, x) { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
  var mix = function (a, b, t) { return "rgb(" + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }) + ")"; };
  var hash = function (x, y) { var n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  for (var i = 0; i < 160; i++) stars.push([hash(i, 1), hash(i, 2), hash(i, 3)]);

  function size() {
    D = Math.min(devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight; cv.width = W * D; cv.height = H * D;
    var t = cover.style.transform; cover.style.transform = "none";
    var r = cover.getBoundingClientRect(); sun0 = r.top + r.height * .4525; cover.style.transform = t; last = -1;
  }
  // one jagged cloud, drawn inward from the screen edge
  function cloud(side, y, w, h, a, b, push) {
    g.save(); g.translate(side > 0 ? W + push : -push, y); g.scale(-side * w, h);
    var l = g.createLinearGradient(0, 0, 1, 0); l.addColorStop(0, a); l.addColorStop(.6, b); g.fillStyle = l;
    g.beginPath(); g.moveTo(-.4, 0); g.lineTo(0, 0); g.bezierCurveTo(.25, -.05, .5, .08, .42, .32); g.bezierCurveTo(.4, .45, .7, .42, .82, .5);
    g.bezierCurveTo(.66, .52, .55, .55, .5, .6); g.bezierCurveTo(.7, .66, .85, .7, 1, .76); g.bezierCurveTo(.6, .78, .3, .7, 0, .8); g.lineTo(-.4, .8); g.fill(); g.restore();
  }
  function draw(q, t) {
    var hor = sun0 + (H * .74 - sun0) * ease(.15, 1.1, q), burn = ease(4.9, 8.4, q), dim = ease(.2, 1.1, q), cx = W / 2;
    g.setTransform(D, 0, 0, D, 0, 0);
    var s = g.createLinearGradient(0, 0, 0, hor);
    s.addColorStop(0, mix([2, 5, 16], [8, 2, 2], burn)); s.addColorStop(.62, mix([8, 17, 48], [40, 8, 4], burn));
    s.addColorStop(.88, mix([86, 36, 48], [150, 34, 10], burn)); s.addColorStop(1, mix([246, 140, 40], [255, 110, 20], burn));
    g.fillStyle = s; g.fillRect(0, 0, W, hor + 1);
    g.fillStyle = "#fff3d6";
    stars.forEach(function (p) { g.globalAlpha = (1 - burn) * (.35 + .65 * p[2]) * (1 - p[1] * .7); g.fillRect(p[0] * W, p[1] * hor * .8, 1 + p[2] * 1.2, 1 + p[2] * 1.2); });
    g.globalAlpha = 1;
    var push = ease(.1, 2.2, q) * W * .12, cw = Math.max(W * .34, 170), ch = H * .12;
    var red = mix([206, 32, 36], [90, 14, 8], burn), org = mix([245, 130, 44], [200, 62, 18], burn), blu = mix([42, 122, 156], [70, 16, 10], burn), gld = mix([244, 200, 116], [226, 92, 26], burn);
    cloud(-1, hor * .16, cw * 1.05, ch, blu, gld, push); cloud(1, hor * .1, cw, ch, blu, gld, push * 1.2);
    cloud(-1, hor * .5, cw * .85, ch * .9, red, org, push * 1.5); cloud(1, hor * .42, cw * .95, ch, red, org, push * 1.4);
    cloud(-1, hor * .78, cw * .7, ch * .5, blu, gld, push * .7); cloud(1, hor * .75, cw * .75, ch * .55, red, org, push * .7);
    var gl = g.createRadialGradient(cx, hor, 0, cx, hor, Math.max(W, H) * .42);
    gl.addColorStop(0, "rgba(255,244,190,.95)"); gl.addColorStop(.05, "rgba(255,196,92,.7)"); gl.addColorStop(.3, "rgba(242,110,40,.28)"); gl.addColorStop(1, "rgba(242,110,40,0)");
    g.fillStyle = gl; g.fillRect(0, 0, W, hor);

    // the calendar floor
    g.fillStyle = mix([7, 16, 50], [10, 2, 2], burn); g.fillRect(0, hor, W, H - hor);
    var f = Math.max(W * .5, H * .62), h = .95, cam = q * 5 + t * .25, near = f * h / (H - hor) * .8, z0 = Math.floor(cam + near), ax, az;
    var X = function (x, z) { return cx + f * x / z; }, Y = function (z) { return hor + f * h / z; };
    var haze = g.createLinearGradient(0, hor, 0, Y(z0 + 39 - cam) + 1); // pages too far away to draw one by one
    haze.addColorStop(0, mix([255, 196, 96], [255, 120, 30], burn)); haze.addColorStop(1, mix([214, 146, 78], [96, 28, 12], burn));
    g.fillStyle = haze; g.fillRect(0, hor, W, Y(z0 + 39 - cam) + 1 - hor);
    for (az = z0 + 38; az >= z0; az--) {
      var a = az + .06 - cam, b = az + .94 - cam; if (b <= near * .5) continue; a = Math.max(a, near * .5);
      var half = Math.ceil(b * W / 2 / f / 1.25) + 1, far = clamp((a - 2) / 16), ya = Y(a), yb = Y(b);
      for (ax = -half; ax <= half; ax++) {
        var l = ax * 1.25 - .59, r = ax * 1.25 + .59, k = hash(ax, az), lit = burn * 1.15 - k;
        g.fillStyle = lit > .16 ? "#170604" : lit > 0 ? mix([255, 176, 70], [150, 30, 8], lit / .16) : mix([236, 206, 140], [250, 160, 70], far);
        g.beginPath(); g.moveTo(X(l, a), ya); g.lineTo(X(r, a), ya); g.lineTo(X(r, b), yb); g.lineTo(X(l, b), yb); g.fill();
        if (a > 7 || lit > .16) continue;
        var m = b - .12; g.fillStyle = "#0a1540"; // header strip
        if (m > a) { g.beginPath(); g.moveTo(X(l, m), Y(m)); g.lineTo(X(r, m), Y(m)); g.lineTo(X(r, b), yb); g.lineTo(X(l, b), yb); g.fill(); }
        for (var d = 0; d < 31; d++) {
          var col = d % 7, z = b - .25 - Math.floor(d / 7) * .14, x = l + .1 + col * .163; if (z < near * .7) continue;
          var px = X(x, z); if (px < -30 || px > W + 30) continue;
          g.fillStyle = col === 0 || col === 6 ? "#b81f1c" : "#0a1540";
          if (a > 3.6) { g.fillRect(px - .035 * f / z, Y(z), .07 * f / z, .07 * f * h / z / z); continue; }
          var u = .11 / 20;
          g.setTransform(D * u * f / z, 0, D * u * f * x / z / z, D * u * f * h / z / z, D * px, D * Y(z)); g.fillText(d + 1, 0, 0); g.setTransform(D, 0, 0, D, 0, 0);
        }
      }
    }
    var v = g.createLinearGradient(0, hor, 0, H); // near pages sink into the dark, as on the cover
    v.addColorStop(0, "rgba(6,12,38," + .25 * dim + ")"); v.addColorStop(.5, "rgba(6,12,38," + (.1 + .4 * dim) + ")"); v.addColorStop(1, "rgba(6,12,38,.88)");
    g.fillStyle = v; g.fillRect(0, hor, W, H - hor);
  }
  function frame(now) {
    requestAnimationFrame(frame);
    var q = scrollY / (innerHeight * .8), t = calm ? 0 : now / 1000;
    if (scrollY > fly.offsetHeight || (calm && q === last)) return;
    g.font = "700 20px Archivo, 'Arial Narrow', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    draw(q, t);
    if (q !== last) {
      last = q; // fly through the cover's sunset, then into the real one
      var z = clamp(q / .95);
      cover.style.transformOrigin = "50% 45.25%"; cover.style.transform = calm ? "none" : "scale(" + (1 + z * z * 7) + ")";
      cover.style.opacity = 1 - ease(.45, .95, q); cta.style.opacity = 1 - ease(.05, .3, q);
      gate.style.visibility = q > .97 ? "hidden" : "visible"; cta.style.visibility = q > .3 ? "hidden" : "inherit";
      beats.forEach(function (b, i) {
        var p = q - .9 - i, o = ease(0, .22, p) * (i === beats.length - 1 ? 1 : 1 - ease(.8, 1, p));
        b.style.opacity = o; b.style.visibility = o ? "visible" : "hidden"; if (!calm) b.style.transform = "scale(" + (.94 + clamp(p) * .12) + ")";
      });
    }
  }
  size(); addEventListener("resize", size); addEventListener("load", size); requestAnimationFrame(frame);
})();
