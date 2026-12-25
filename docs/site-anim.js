/* Platine DUO — page d'accueil animée : formes d'onde qui défilent, titre lettre par lettre, texte tournant,
   apparitions au défilement, carrousel des captures et carrousel des logiciels DUO (même moteur que Solar DUO et le portail).
   © Jacques Branas — GNU GPL v3 ou ultérieure */
(function () {
  "use strict";
  var S = window.SUITE_DUO || { strings: { fr: {} }, apps: [] };
  var APPS = S.apps, N = APPS.length, lang = document.documentElement.lang || "fr", SELF = "platine";
  var PORTAL = "https://deltapassion.github.io/", IMG = PORTAL + "img/";
  var REDUCE = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById(id); };
  function t(k) { var d = S.strings[lang] || {}; return d[k] != null ? d[k] : (S.strings.fr[k] != null ? S.strings.fr[k] : ""); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- barre de progression */
  var prog = $("prog");
  function onScroll() { var h = document.documentElement.scrollHeight - innerHeight; prog.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%"; }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- formes d'onde des platines A et B, calées sur les temps */
  (function () {
    var c = $("wave"); if (!c) return;
    var x = c.getContext("2d"), W, H, dpr = Math.min(2, window.devicePixelRatio || 1), BEAT = 150, SPEED = 95, seen = true;
    function rs() { W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); if (REDUCE) draw(0); }
    function rnd(n) { var v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); }
    // amplitude du son : attaque sur le temps, coups intermédiaires de percussion
    function amp(p, seed) {
      var b = Math.floor(p / BEAT), f = p / BEAT - b, a = Math.exp(-f * 4.6);
      if (f > .5) a = Math.max(a, (.35 + .3 * rnd(b + seed)) * Math.exp(-(f - .5) * 9));
      if (f > .75 && rnd(b * 3 + seed) > .45) a = Math.max(a, .5 * Math.exp(-(f - .75) * 12));
      return a * (.75 + .25 * rnd(Math.floor(p / 4) + seed * 9));
    }
    function lane(y, h, off, seed, col) {
      x.fillStyle = col;
      for (var i = 0; i < W; i += 3) { var a = amp(i + off, seed) * h; x.fillRect(i, y - a, 2, a * 2); }
    }
    function draw(ts) {
      var off = ts / 1000 * SPEED + 5000, mid = W / 2;
      x.clearRect(0, 0, W, H);
      x.fillStyle = "rgba(255,255,255,.16)";
      for (var i = -(off % BEAT); i < W; i += BEAT) x.fillRect(i, H * .08, 1, H * .84);
      lane(H * .3, H * .2, off, 3, "rgba(47,178,255,.85)"); lane(H * .72, H * .2, off, 8, "rgba(255,134,54,.85)");
      x.fillStyle = "#fff"; x.fillRect(mid - 1, H * .04, 2, H * .92);
    }
    function fr(ts) { if (seen && !document.hidden) draw(ts); requestAnimationFrame(fr); }
    rs(); addEventListener("resize", rs);
    if (REDUCE) return;
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(c);
    requestAnimationFrame(fr);
  })();

  /* ---------- titre lettre par lettre */
  document.querySelectorAll(".hero h1").forEach(function (h) {
    var s = h.textContent, k = 0; h.setAttribute("aria-label", s); h.textContent = "";
    s.split(" ").forEach(function (w, wi) {
      if (wi) h.appendChild(document.createTextNode(" "));
      var g = document.createElement("span"); g.className = "w"; g.setAttribute("aria-hidden", "true");
      w.split("").forEach(function (ch) { var e = document.createElement("span"); e.className = "ch"; e.textContent = ch; e.style.animationDelay = (.2 + k++ * .07) + "s"; g.appendChild(e); });
      h.appendChild(g);
    });
  });

  /* ---------- texte tournant : les fonctions du logiciel */
  var rotI = 0, rotTimer;
  function words() { return ["f1t", "f3t", "s03t", "f4t", "f5t", "s08t", "t2t", "s12t"].map(function (k) { var e = document.querySelector('[data-i="' + k + '"]'); return e ? e.textContent : ""; }).filter(Boolean); }
  function typeRot() {
    clearTimeout(rotTimer);
    var W = words(), el = $("rotT"); if (!W.length || !el) return;
    var w = W[rotI % W.length], i = 0, del = false;
    if (REDUCE) { el.textContent = w; rotTimer = setTimeout(function () { rotI++; typeRot(); }, 3000); return; }
    (function step() {
      if (!del) { i++; el.textContent = w.slice(0, i); if (i >= w.length) { del = true; rotTimer = setTimeout(step, 1700); return; } rotTimer = setTimeout(step, 55); }
      else { i--; el.textContent = w.slice(0, i); if (i <= 0) { rotI++; typeRot(); return; } rotTimer = setTimeout(step, 24); }
    })();
  }

  /* ---------- icônes des logiciels DUO sous le titre */
  APPS.forEach(function (a) {
    var e = document.createElement("a"), me = a.id === SELF; e.href = me ? "#suite" : a.site; e.title = a.name; if (me) e.className = "me";
    e.innerHTML = '<img src="' + (me ? "assets/apple-touch-icon.png" : IMG + a.id + "-icon.png") + '" alt="' + esc(a.name) + '">';
    if (!me) { e.target = "_blank"; e.rel = "noopener"; }
    $("heroIcons").appendChild(e);
  });

  /* ---------- apparitions au défilement et compteurs */
  var RV = ".wrap > h2, .wrap > .sub, .wrap > .lead, #fonctions .card, .tlgrid > div, .tlsec figure, .yt, .os, .support, .doc, .st, .c3-under";
  document.querySelectorAll(RV).forEach(function (e) { e.classList.add("rv"); });
  function fmt(n) { try { return n.toLocaleString(lang); } catch (e) { return String(n); } }
  function anim(el, to, ms) {
    if (REDUCE || !to) { el.textContent = fmt(to); return; }
    var t0 = null; function f(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / ms), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(Math.round(to * e)); if (p < 1) requestAnimationFrame(f); } requestAnimationFrame(f);
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target, sib = [].slice.call(el.parentElement.children).filter(function (n) { return n.classList.contains("rv"); }), k = Math.max(0, sib.indexOf(el));
      el.style.transitionDelay = (k % 8 * 0.07) + "s"; el.classList.add("in"); io.unobserve(el);
      el.querySelectorAll("[data-n]").forEach(function (b) { anim(b, +b.dataset.n, 1400); });
    });
  }, { threshold: .12 }) : null;
  document.querySelectorAll(".rv").forEach(function (e) { if (io) io.observe(e); else e.classList.add("in"); });

  /* ---------- carrousel façon Compiz (Cover Switch), comme le portail DUO
     o : root (zone 3D), dots, n (nombre d'images), start, face(i) → HTML, label(i), ratio et max (taille des cartes), onFront(i), onZoom(i) */
  function coverSwitch(o) {
    var c3 = o.root, ring = c3.querySelector(".c3-ring"), N = o.n, cards = [], pos = o.start || 0, tgt = pos, CW = 500, drag = null, hover = false, inView = false, front = -1, aTimer = null, raf = 0, last = 0;
    var G = { gap: 0, step: 0, depth: 0, ang: 62 };
    for (var i = 0; i < N; i++) (function (i) {
      var f = document.createElement("figure"), face = o.face(i); f.className = "c3-card" + (o.cls ? o.cls(i) : ""); f.dataset.i = i;
      f.innerHTML = '<div class="c3-face">' + face + '</div><div class="c3-refl" aria-hidden="true">' + face + '</div>';
      ring.appendChild(f); cards.push(f);
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("aria-label", o.label(i)); b.onclick = function () { go(i); }; o.dots.appendChild(b);
    })(i);
    function layout() {
      var w = c3.clientWidth, small = w < 700;
      CW = Math.round(Math.max(220, Math.min(o.max, w * (small ? .72 : o.part), innerHeight * .54 / o.ratio))); var CH = Math.round(CW * o.ratio + (o.bar || 0));
      c3.style.setProperty("--cw", CW + "px"); c3.style.setProperty("--ch", CH + "px");
      G.gap = CW * (small ? .62 : .72); G.step = CW * (small ? .16 : .2); G.depth = CW * .55; G.ang = small ? 58 : 62;
      c3.style.perspective = Math.round(CW * (small ? 2.6 : 2.4)) + "px"; paint();
    }
    function rel(i) { var d = i - pos; d = ((d % N) + N) % N; if (d > N / 2) d -= N; return d; }
    function paint() {
      cards.forEach(function (f, i) {
        var d = rel(i), ad = Math.abs(d), s = Math.max(-1, Math.min(1, d)), as = Math.abs(s);
        var x = s * G.gap + (d - s) * G.step, z = -as * G.depth - (ad - as) * CW * .06, r = -s * G.ang;
        f.style.transform = "translateX(" + x.toFixed(1) + "px) translateZ(" + z.toFixed(1) + "px) rotateY(" + r.toFixed(2) + "deg)";
        f.style.zIndex = String(100 - Math.round(ad * 10));
        f.style.opacity = ad > 3.4 ? "0" : ad > 2.6 ? String(((3.4 - ad) / 0.8).toFixed(2)) : "1";
        f.style.visibility = ad > 3.4 ? "hidden" : "";
        f.style.pointerEvents = ad > 3 ? "none" : "";
        var dim = Math.min(.55, as * .3 + (ad - as) * .08); f.querySelectorAll(".c3-dim").forEach(function (e) { e.style.opacity = dim.toFixed(3); });
      });
      var fi = ((Math.round(pos) % N) + N) % N; if (fi !== front) { front = fi; show(); }
    }
    function show() {
      [].forEach.call(o.dots.children, function (b, k) { b.classList.toggle("on", k === front); });
      cards.forEach(function (f, k) { f.classList.toggle("front", k === front); });
      o.onFront(front);
    }
    // avance selon le temps écoulé : même durée sur un PC lent ou rapide
    function loop(ts) {
      raf = 0; var dt = last ? Math.min(250, ts - last) : 16; last = ts;
      if (!drag) { var d = tgt - pos; pos += d * (REDUCE ? 1 : 1 - Math.exp(-dt / 130)); if (Math.abs(tgt - pos) < .002) pos = tgt; }
      paint(); if (drag || pos !== tgt) raf = requestAnimationFrame(loop); else last = 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    function go(i) { var cur = Math.round(tgt), d = ((i - cur) % N + N) % N; if (d > N / 2) d -= N; tgt = cur + d; kick(); auto(); }
    function step(n) { tgt = Math.round(tgt) + n; kick(); auto(); }
    function auto() { clearTimeout(aTimer); if (REDUCE || hover || drag || !inView || document.hidden || $("lb").classList.contains("on")) return; aTimer = setTimeout(function () { step(1); }, 5200); }
    c3.querySelector(".prev").onclick = function (e) { e.stopPropagation(); step(-1); }; c3.querySelector(".next").onclick = function (e) { e.stopPropagation(); step(1); };
    c3.addEventListener("keydown", function (e) { if (e.key === "ArrowRight") { step(1); e.preventDefault(); } else if (e.key === "ArrowLeft") { step(-1); e.preventDefault(); } else if (e.key === "Enter" && e.target === c3) { o.onZoom(front); } });
    c3.addEventListener("pointerdown", function (e) { if (e.button !== 0 || e.target.closest("button")) return; drag = { x: e.clientX, p: pos, v: 0, lx: e.clientX, lt: performance.now(), moved: false, id: e.pointerId }; clearTimeout(aTimer); });
    c3.addEventListener("pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 6) { drag.moved = true; c3.classList.add("drag"); try { c3.setPointerCapture(e.pointerId); } catch (_) {} }
      if (!drag.moved) return; var now = performance.now(), k = 1 / (G.gap * .9); pos = drag.p - dx * k; var dt = Math.max(1, now - drag.lt); drag.v = -(e.clientX - drag.lx) * k / dt; drag.lx = e.clientX; drag.lt = now; kick();
    });
    function end(e) {
      if (!drag) return; var d = drag; drag = null; c3.classList.remove("drag");
      if (!d.moved) { var f = e.type === "pointerup" && e.target.closest && e.target.closest(".c3-card"); if (f) { var i = +f.dataset.i; if (i === front) o.onZoom(i); else go(i); } auto(); return; }
      tgt = Math.round(pos + Math.max(-2, Math.min(2, d.v * 260))); kick(); auto();
    }
    c3.addEventListener("pointerup", end); c3.addEventListener("pointercancel", end);
    c3.addEventListener("mouseenter", function () { hover = true; clearTimeout(aTimer); }); c3.addEventListener("mouseleave", function () { hover = false; auto(); });
    document.addEventListener("visibilitychange", auto);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; auto(); }, { threshold: .35 }).observe(c3);
    addEventListener("resize", layout);
    layout();
    return { cards: cards, refresh: function () { o.onFront(front); } };
  }
  function zoom(src, title) { var lb = $("lb"), im = lb.querySelector("img"); im.src = src; im.alt = title; lb.querySelector("figcaption").textContent = title; lb.classList.add("on"); }
  $("lb").onclick = function () { this.classList.remove("on"); };
  addEventListener("keydown", function (e) { if (e.key === "Escape") $("lb").classList.remove("on"); });

  /* ---------- l'application en images : captures/<langue>-<nom>.jpg */
  // capture absente dans une langue : version anglaise
  document.addEventListener("error", function (e) { var m = e.target.tagName === "IMG" && /captures\/(?!en-)[a-z]{2}-/.exec(e.target.src); if (m) e.target.src = e.target.src.replace(/captures\/[a-z]{2}-/, "captures/en-"); }, true);
  var SHOTS = [].slice.call(document.querySelectorAll("#shotList li")), ICON = "assets/favicon.png";
  function shotSrc(i) { return "captures/" + lang + "-" + SHOTS[i].dataset.shot + ".jpg"; }
  function shotT(i) { return SHOTS[i].querySelector("b").textContent; }
  var suite = null, capT, shots = coverSwitch({
    root: $("s3"), dots: $("s3dots"), n: SHOTS.length, start: 0, ratio: 9 / 16, bar: 24, part: .56, max: 860, label: shotT,
    face: function (i) {
      return '<div class="c3-bar"><i></i><i></i><i></i><img src="' + ICON + '" alt=""><span>Platine DUO</span></div>'
        + '<div class="c3-shot"><img class="shot" src="' + shotSrc(i) + '" alt="" draggable="false"></div><div class="c3-dim"></div>';
    },
    onFront: function (i) {
      var c = $("shotCap"); c.classList.add("fade"); clearTimeout(capT);
      capT = setTimeout(function () { c.querySelector("h3").textContent = shotT(i); c.querySelector("p").textContent = SHOTS[i].querySelector("span").textContent; c.classList.remove("fade"); }, REDUCE ? 0 : 160);
    },
    onZoom: function (i) { zoom(shotSrc(i), shotT(i)); }
  });
  function shotsLang() {
    shots.cards.forEach(function (f, i) { f.querySelectorAll("img.shot").forEach(function (im) { var u = shotSrc(i); if (im.getAttribute("src") !== u) im.src = u; }); });
    [].forEach.call($("s3dots").children, function (b, i) { b.setAttribute("aria-label", shotT(i)); });
    shots.refresh();
  }

  /* ---------- les logiciels de la suite DUO */
  function appSrc(a) { return IMG + a.id + "-1.jpg"; }
  suite = coverSwitch({
    root: $("c3"), dots: $("c3dots"), n: N, start: Math.max(0, APPS.map(function (a) { return a.id; }).indexOf(SELF)), ratio: .62, part: .4, max: 560,
    label: function (i) { return APPS[i].name; }, cls: function (i) { return APPS[i].photo ? " photo" : ""; },
    face: function (i) {
      var a = APPS[i];
      return '<div class="c3-bar"><i></i><i></i><i></i><img src="' + IMG + a.id + '-icon.png" alt=""><span>' + esc(a.name) + '</span></div>'
        + '<div class="c3-shot"><img class="shot" src="' + appSrc(a) + '" alt="" draggable="false"><span class="c3-badge"><img src="' + IMG + a.id + '-icon.png" alt="">' + esc(a.name) + '</span>'
        + (a.credit ? '<span class="c3-credit">📷 ' + esc(a.credit) + '</span>' : '') + '</div><div class="c3-dim"></div>';
    },
    onFront: function (i) { panel(i); },
    onZoom: function (i) { zoom(appSrc(APPS[i]), APPS[i].name); }
  });
  var apT;
  function panel(i) {
    var a = APPS[i], p = $("apanel"), me = a.id === SELF;
    p.classList.add("fade");
    clearTimeout(apT); apT = setTimeout(function () {
      p.style.setProperty("--ac", a.color);
      $("apIcon").src = IMG + a.id + "-icon.png"; $("apName").textContent = a.name; $("apFam").textContent = t(a.fam === "dj" ? "fam_dj" : "fam_elec");
      $("apDesc").textContent = t("d_" + a.id);
      $("apSite").href = me ? "#" : a.site; $("apSite").target = me ? "" : "_blank";
      var v = a.video || {}, u = v[lang] || v.en || v.fr; $("apVideo").hidden = !u && !me;
      $("apVideo").href = me ? "#video" : "https://youtu.be/" + u; $("apVideo").target = me ? "" : "_blank";
      p.classList.remove("fade");
    }, REDUCE ? 0 : 180);
  }

  /* ---------- liens vers toute la suite (pied de page) */
  $("footApps").innerHTML = APPS.map(function (a) {
    return '<a href="' + esc(a.id === SELF ? "#" : a.site) + '"><img src="' + IMG + a.id + '-icon.png" alt="" loading="lazy">' + esc(a.name) + '</a>';
  }).join("") + '<a class="all" href="' + PORTAL + '">◎ <span data-s="a_h"></span></a>';

  /* ---------- langue (le reste de la page change dans index.html) */
  function setLang(l) {
    lang = S.strings[l] ? l : "fr";
    document.querySelectorAll("[data-s]").forEach(function (e) { e.textContent = t(e.dataset.s); });
    shotsLang(); suite.refresh(); rotI = 0; typeRot();
  }
  document.addEventListener("sitelang", function (e) { setLang(e.detail); });
  setLang(document.documentElement.lang || "fr");
})();
