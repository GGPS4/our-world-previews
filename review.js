(function () {
  var key = "our-world-feedback", sets = [].slice.call(document.querySelectorAll("fieldset")), final = document.getElementById("final");
  var note = document.getElementById("note"), wa = document.getElementById("wa");
  // answers stay in this browser so they survive opening a version and coming back
  try {
    var old = JSON.parse(localStorage.getItem(key)) || {};
    sets.forEach(function (s, i) {
      var o = (old.v || [])[i] || {};
      s.querySelectorAll("input").forEach(function (r) { r.checked = r.value === o.pick; });
      s.querySelector("textarea").value = o.text || "";
    });
    final.value = old.final || "";
  } catch (e) {}
  function read() {
    return { v: sets.map(function (s) { var c = s.querySelector("input:checked"); return { pick: c ? c.value : "", text: s.querySelector("textarea").value.trim() }; }), final: final.value.trim() };
  }
  function message(d) {
    var out = [];
    d.v.forEach(function (o, i) { if (o.pick || o.text) out.push(sets[i].dataset.name + ": " + [o.pick, o.text].filter(Boolean).join(". ")); });
    if (d.final) out.push("Final version: " + d.final);
    return out.length ? "Our World site feedback\n\n" + out.join("\n\n") : "";
  }
  function save() {
    var d = read(), m = message(d);
    try { localStorage.setItem(key, JSON.stringify(d)); } catch (e) {}
    wa.href = "https://wa.me/" + (m ? "?text=" + encodeURIComponent(m) : ""); note.textContent = "";
  }
  addEventListener("input", save); save();
  wa.addEventListener("click", function (e) { if (!message(read())) { e.preventDefault(); note.textContent = "Pick or write something first, then send."; } });
  document.getElementById("copy").addEventListener("click", function () {
    var m = message(read());
    if (!m) { note.textContent = "Pick or write something first, then copy."; return; }
    var fail = function () { note.textContent = "Copying didn’t work in this browser. Use Send on WhatsApp instead."; };
    if (!navigator.clipboard) return fail();
    navigator.clipboard.writeText(m).then(function () { note.textContent = "Copied. Paste it into a message."; }, fail);
  });
})();
