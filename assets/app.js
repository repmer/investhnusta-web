(function () {
  "use strict";
  var D = window.SITE_DATA, T = window.I18N, LANGS = window.LANGS;
  var langIdx = 0, filter = "all";

  /* ---------- jazyk ---------- */
  function t(key) { var v = T[key]; return v ? (v[langIdx] || v[0]) : key; }
  function pick(arr) { return arr[langIdx] || arr[0]; }
  function fmt(n) {
    var loc = ["sk-SK", "en-GB", "de-DE", "pl-PL", "hu-HU"][langIdx];
    try { return new Intl.NumberFormat(loc).format(n); } catch (e) { return String(n); }
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function applyLang() {
    document.documentElement.lang = LANGS[langIdx];
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { el.placeholder = t(el.getAttribute("data-i18n-ph")); });
    document.querySelectorAll("#langs button").forEach(function (b, i) { b.setAttribute("aria-pressed", i === langIdx ? "true" : "false"); });
    renderFilters(); renderGrid(); renderSelect();
    var dlg = document.getElementById("detail");
    if (dlg.open && dlg.dataset.id) openDetail(dlg.dataset.id);
  }

  function buildLangs() {
    var box = document.getElementById("langs");
    LANGS.forEach(function (l, i) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = l; b.lang = l;
      b.addEventListener("click", function () {
        langIdx = i;
        try { localStorage.setItem("ih-lang", l); } catch (e) {}
        applyLang();
      });
      box.appendChild(b);
    });
    var saved = null;
    try { saved = localStorage.getItem("ih-lang"); } catch (e) {}
    if (!saved) {
      var nav = (navigator.language || "sk").slice(0, 2).toLowerCase();
      if (nav === "cs") nav = "sk";
      saved = LANGS.indexOf(nav) >= 0 ? nav : "sk";
    }
    langIdx = Math.max(0, LANGS.indexOf(saved));
  }

  /* ---------- objekty ---------- */
  var TYPES = ["all", "hall", "multi", "land"];
  function renderFilters() {
    var box = document.getElementById("filters");
    box.innerHTML = "";
    TYPES.forEach(function (ty) {
      var n = ty === "all" ? D.objects.length : D.objects.filter(function (o) { return o.type === ty; }).length;
      if (!n) return;
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-pressed", filter === ty ? "true" : "false");
      b.innerHTML = esc(t("filter_" + ty)) + '<span class="cnt">' + n + "</span>";
      b.addEventListener("click", function () { filter = ty; renderFilters(); renderGrid(); });
      box.appendChild(b);
    });
  }

  function keyFacts(o) {
    var s = o.specs, f = [];
    if (s.area) f.push([t("lbl_area"), fmt(s.area) + " m²"]);
    if (s.land) f.push([t("lbl_land"), fmt(s.land) + " m²"]);
    if (s.floors) f.push([t("lbl_floors"), s.floors]);
    if (s.height) f.push([t("lbl_height"), fmt(s.height) + " m"]);
    if (s.floorHeight) f.push([t("lbl_floorh"), fmt(s.floorHeight) + " m"]);
    return f;
  }

  function photo(o, big) {
    return '<div class="ph"><img src="' + esc(o.photo) + '" alt="' + esc(pick(o.name)) + '" loading="' + (big ? "eager" : "lazy") + '" onerror="this.parentNode.classList.add(\'noimg\')">' +
      '<div class="fallback"><span>' + esc(t("photo_soon")) + "</span><b>" + esc(o.ref || "P") + "</b></div>" +
      '<span class="tag">' + esc(t("type_" + o.type)) + "</span></div>";
  }

  function renderGrid() {
    var grid = document.getElementById("grid");
    grid.innerHTML = "";
    D.objects.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "obj";
      b.hidden = !(filter === "all" || o.type === filter);
      b.innerHTML = photo(o) +
        '<div class="obj-body"><h3>' + esc(pick(o.name)) + "</h3>" +
        '<div class="facts">' + keyFacts(o).map(function (f) { return "<span>" + esc(f[0]) + " <b>" + esc(f[1]) + "</b></span>"; }).join("") + "</div>" +
        '<span class="obj-more">' + esc(t("detail_open")) + ' <span aria-hidden="true">→</span></span></div>';
      b.addEventListener("click", function () { openDetail(o.id); });
      grid.appendChild(b);
    });
    document.getElementById("statCount").textContent = D.objects.length;
  }

  var ICON = {
    el: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    gas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2c3 4 6 7 6 11a6 6 0 0 1-12 0c0-2 1-4 2-5 0 2 1 3 2 3 0-4 1-6 2-9z"/></svg>',
    water: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/></svg>',
    sewer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    heat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21V9l8-6 8 6v12z"/></svg>'
  };

  function openDetail(id) {
    var o = D.objects.filter(function (x) { return x.id === id; })[0];
    if (!o) return;
    var s = o.specs, rows = keyFacts(o);
    if (s.lifts) rows.push([t("lbl_lifts"), s.lifts]);
    if (s.liftLoad) rows.push([t("lbl_load"), fmt(s.liftLoad) + " kg"]);
    if (s.heating) rows.push([t("lbl_heat"), t("val_heat")]);
    if (s.crane) rows.push([t("lbl_crane"), t("val_crane")]);
    if (s.parcels) rows.push([t("lbl_parcels"), s.parcels]);
    if (o.ref) rows.push([t("lbl_ref"), o.ref]);
    rows.push([t("price_label"), t("price_val")]);
    var utils = [["el", "u_el", "13,5 MVA"], ["gas", "u_gas", "1 115 m³/h"], ["water", "u_water", "2,72 l/s"], ["sewer", "u_sewer", ""], ["heat", "u_heat", ""]];
    var dlg = document.getElementById("detail");
    dlg.dataset.id = id;
    dlg.innerHTML =
      '<button class="d-close" type="button" aria-label="' + esc(t("close")) + '">×</button>' +
      '<div class="d-grid">' + photo(o, true) +
      '<div class="d-body"><span class="kicker">' + esc(t("type_" + o.type)) + "</span>" +
      '<h2 id="d-title" style="font-size:clamp(26px,3vw,36px)">' + esc(pick(o.name)) + "</h2>" +
      '<p style="color:var(--steel)">' + esc(pick(o.desc)) + "</p>" +
      '<table class="spec"><tbody>' + rows.map(function (r) { return "<tr><th>" + esc(r[0]) + "</th><td>" + esc(r[1]) + "</td></tr>"; }).join("") + "</tbody></table>" +
      '<span class="d-label">' + esc(t("utilities_park")) + "</span>" +
      '<div class="chips">' + utils.map(function (u) { return '<span class="chip">' + ICON[u[0]] + esc(t(u[1])) + (u[2] ? " · " + u[2] : "") + "</span>"; }).join("") + "</div>" +
      '<a class="btn btn-primary" href="#kontakt" data-interest="' + esc(o.id) + '">' + esc(t("detail_cta")) + "</a></div></div>";
    dlg.querySelector(".d-close").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector("[data-interest]").addEventListener("click", function () {
      document.getElementById("f-interest").value = o.id;
      dlg.close();
    });
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
  }
  document.getElementById("detail").addEventListener("click", function (e) { if (e.target === this) this.close(); });

  /* ---------- formulár ---------- */
  function renderSelect() {
    var sel = document.getElementById("f-interest"), cur = sel.value;
    sel.innerHTML = '<option value="">' + esc(t("f_any")) + "</option>" +
      D.objects.map(function (o) { return '<option value="' + esc(o.id) + '">' + esc(pick(o.name)) + "</option>"; }).join("");
    sel.value = cur;
  }
  document.getElementById("form").addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = document.getElementById("formMsg");
    var name = document.getElementById("f-name").value.trim(), mail = document.getElementById("f-email").value.trim();
    msg.textContent = (!name || !mail) ? t("f_required") : t("f_demo");
  });

  /* ---------- video ---------- */
  (function () {
    var box = document.getElementById("videoBox"), v = D.video;
    if (v.poster) {
      var img = new Image();
      img.onload = function () { box.classList.add("hasposter"); box.insertBefore(img, box.firstChild); };
      img.src = v.poster; img.alt = "";
    }
    document.getElementById("playBtn").addEventListener("click", function () {
      if (v.youtube) {
        box.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.youtube) + '?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Video"></iframe>';
        return;
      }
      var vid = document.createElement("video");
      vid.controls = true; vid.playsInline = true; vid.src = v.file;
      vid.addEventListener("error", function () {
        var note = document.getElementById("videoNote");
        if (note) { note.removeAttribute("data-i18n"); note.textContent = t("video_missing"); }
      });
      vid.addEventListener("loadeddata", function () {
        box.innerHTML = ""; box.appendChild(vid);
        var p = vid.play(); if (p && p.catch) p.catch(function () {});
      });
      vid.load();
    });
  })();

  /* ---------- mobilné menu ---------- */
  var burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });

  buildLangs();
  applyLang();
})();
