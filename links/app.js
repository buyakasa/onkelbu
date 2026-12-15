(function () {
  "use strict";
  var cfg = window.ONKELBU || {};

  /* Tracking-Skripte nur laden, wenn in config.js etwas eingetragen ist */
  function load(src, attrs) {
    var s = document.createElement("script");
    s.async = true; s.defer = true; s.src = src;
    for (var k in attrs) { if (attrs.hasOwnProperty(k)) s.setAttribute(k, attrs[k]); }
    document.head.appendChild(s);
  }
  if (cfg.umami) load(cfg.umamiSrc || "https://cloud.umami.is/script.js", { "data-website-id": cfg.umami });
  if (cfg.goatcounter) load("https://gc.zgo.at/count.js", { "data-goatcounter": "https://" + cfg.goatcounter + ".goatcounter.com/count" });

  /* Ereignis an beide Tools melden, ohne dass die Seite bei Fehlern kaputtgeht */
  function track(name) {
    try { if (window.umami && typeof window.umami.track === "function") window.umami.track(name); } catch (e) {}
    try { if (window.goatcounter && typeof window.goatcounter.count === "function") window.goatcounter.count({ path: name, title: name, event: true }); } catch (e) {}
  }

  /* Alles mit data-track wird beim Klick gezählt */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-track]") : null;
    if (t) track(t.getAttribute("data-track"));
  });

  /* Lernmittel auf- und zuklappen */
  var btn = document.getElementById("lm-btn");
  var panel = document.getElementById("lm-panel");
  function setOpen(open, fromClick) {
    panel.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open && fromClick) {
      track("lernmittel/offen");
      setTimeout(function () { btn.scrollIntoView({ behavior: "smooth", block: "start" }); }, 60);
    }
  }
  btn.addEventListener("click", function () { setOpen(!panel.classList.contains("open"), true); });
  /* Themen-Auswahl: zeigt nur die Hefte der gewaehlten Kategorie */
  var chips = document.querySelectorAll(".chip[data-cat]");
  function showCat(cat) {
    for (var i = 0; i < chips.length; i++) chips[i].setAttribute("aria-selected", chips[i].getAttribute("data-cat") === cat ? "true" : "false");
    var groups = document.querySelectorAll("[data-group]");
    for (var j = 0; j < groups.length; j++) groups[j].hidden = groups[j].getAttribute("data-group") !== cat;
  }
  for (var c = 0; c < chips.length; c++) chips[c].addEventListener("click", function (e) { showCat(e.currentTarget.getAttribute("data-cat")); });

  if (location.hash === "#lernmittel") setOpen(true, false);
})();
