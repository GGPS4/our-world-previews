(function () {
  var s = window.SITE || {};
  var web = function (u) { return /^https:\/\//i.test((u || "").trim()); };
  var note = function (t) {
    var n = document.createElement("span");
    n.className = "placeholder"; n.textContent = "Placeholder: " + t;
    return n;
  };
  var link = function (text, href, cls) {
    var a = document.createElement("a");
    a.href = href; a.textContent = text; if (cls) a.className = cls;
    if (web(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  };

  document.querySelectorAll("[data-order]").forEach(function (el) {
    if (web(s.amazonUrl)) { el.append(link("Order now", s.amazonUrl.trim(), "order")); return; }
    var b = document.createElement("button");
    b.type = "button"; b.className = "order"; b.disabled = true; b.textContent = "Order now";
    el.append(b, note("Amazon link"));
  });

  var bio = document.querySelector("[data-bio]");
  if ((s.bio || "").trim()) bio.textContent = s.bio.trim(); else bio.append(note("a short bio from Milo"));

  if (s.authorPhoto === "none") {
    document.querySelector("[data-photo]").remove();
  } else if (s.authorPhoto) {
    var img = new Image();
    img.src = s.authorPhoto; img.alt = "Milo Lemberger"; img.className = "portrait";
    document.querySelector("[data-photo]").append(img);
  } else {
    var box = note("author photo (optional)"); box.classList.add("portrait");
    document.querySelector("[data-photo]").append(box);
  }

  var list = document.querySelector("[data-socials]");
  (s.socials || []).forEach(function (x) {
    var li = document.createElement("li");
    li.append(web(x.url) ? link(x.name, x.url.trim()) : note(x.name + " link"));
    list.append(li);
  });

  var mail = document.querySelector("[data-email]");
  if (/^\S+@\S+\.\S+$/.test((s.email || "").trim())) mail.append(link(s.email.trim(), "mailto:" + s.email.trim()));
  else mail.append(note("contact email"));

  // The sky catches fire while the second half of the synopsis is mid-screen, then night comes back.
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      document.body.classList.toggle("burning", e[e.length - 1].isIntersecting);
    }, { rootMargin: "-45% 0px -45% 0px" }).observe(document.querySelector(".cracks"));
  }
})();
