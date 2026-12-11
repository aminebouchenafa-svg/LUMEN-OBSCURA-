/*
 * Lumen Obscura · application
 * Navigation par adresse :  #/monde  →  #/monde/theme  →  #/monde/theme/volume  →  …/lire
 */
(function () {
  "use strict";

  const D = window.BIBLIOTHEQUE;
  const S = window.SCENES;
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const mondes = D.mondes;
  mondes.forEach((m) => m.livres.sort((a, b) => a.vol - b.vol));
  // Identifiant unique d'un livre dans l'adresse : "id" s'il existe, sinon son numéro de volume.
  const cle = (l) => String(l.id || l.vol);

  // ── Outils ─────────────────────────────────────────────────
  function romain(n) {
    const t = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
    let r = "";
    for (const [v, s] of t) while (n >= v) { r += s; n -= v; }
    return r;
  }
  const couverture = (l) => "couvertures/" + l.fichier + ".jpg";
  const cheminPdf = (m, l) => m.dossier + l.fichier + ".pdf";
  const sansAccent = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  // ── État & adresse ─────────────────────────────────────────
  const etat = { monde: null, cycle: null, livre: null, lecture: null };

  function lireAdresse() {
    const p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
    return { monde: p[0], cycle: p[1], vol: p[2] || null, lire: p[3] === "lire" };
  }
  function aller(parties) {
    const h = "#/" + parties.filter((x) => x != null && x !== "").map(encodeURIComponent).join("/");
    if (location.hash !== h) location.hash = h;
    else appliquer();
  }
  function remonter() {
    const h = lireAdresse();
    if (h.lire) aller([h.monde, h.cycle, h.vol]);
    else if (h.vol) aller([h.monde, h.cycle]);
    else if (h.cycle) aller([h.monde]);
  }

  function appliquer() {
    const h = lireAdresse();
    const m = mondes.find((x) => x.id === h.monde) || mondes[0];
    if (etat.monde !== m) changerMonde(m);

    const c = m.cycles.find((x) => x.id === h.cycle) || null;
    if (c) ouvrirTheme(m, c); else fermerPanneau("#panneau-theme");

    const l = c ? m.livres.find((x) => cle(x) === h.vol && x.cycle === c.id) : null;
    if (l) ouvrirFiche(m, c, l); else fermerPanneau("#panneau-fiche");

    if (l && h.lire) ouvrirLiseuse(m, l); else fermerLiseuse();
    etat.cycle = c; etat.livre = l;
  }

  // ── Mondes & transitions ───────────────────────────────────
  let premierAffichage = true;
  function changerMonde(m) {
    const precedent = etat.monde;
    etat.monde = m;
    const poser = () => {
      document.body.className = "decor-" + m.decor;
      const [a, ...b] = m.nom.split(" ");
      $("#marque-a").textContent = a;
      $("#marque-b").textContent = b.join(" ");
      document.title = m.nom + " · La bibliothèque";
      const fabrique = S[m.decor] || S.neon;
      $("#scene").innerHTML = fabrique(m, mondes);
      brancherScene(m);
      Ambiance.mode(m.decor);
      Son.mode(m.decor);
    };
    if (!precedent || premierAffichage || reduit) {
      premierAffichage = false;
      poser();
      return;
    }
    const voile = $("#voile");
    $("#voile-texte").textContent = m.nom;
    voile.className = "vers-" + m.decor + " actif";
    setTimeout(() => {
      poser();
      setTimeout(() => voile.classList.remove("actif"), 450);
    }, 900);
  }

  function brancherScene(m) {
    $$(".presentoir, .niche[data-cycle]", $("#scene")).forEach((b) =>
      b.addEventListener("click", () => aller([m.id, b.dataset.cycle])));
    $$(".portail", $("#scene")).forEach((b) =>
      b.addEventListener("click", () => aller([b.dataset.monde])));
  }

  // ── Panneaux ───────────────────────────────────────────────
  let dernierFocus = null;
  function montrer(sel) {
    const p = $(sel);
    if (!p.hidden) return p;
    dernierFocus = document.activeElement;
    p.hidden = false;
    requestAnimationFrame(() => p.classList.add("ouvert"));
    const f = $(".fermer", p);
    if (f) setTimeout(() => f.focus({ preventScroll: true }), 50);
    document.body.classList.add("bloque");
    return p;
  }
  function fermerPanneau(sel) {
    const p = $(sel);
    if (p.hidden) return;
    p.classList.remove("ouvert");
    setTimeout(() => { if (!p.classList.contains("ouvert")) p.hidden = true; majBlocage(); }, 280);
    if (dernierFocus && document.contains(dernierFocus)) dernierFocus.focus({ preventScroll: true });
  }
  function majBlocage() {
    const ouvert = $$(".panneau, .liseuse").some((p) => !p.hidden);
    document.body.classList.toggle("bloque", ouvert);
  }

  // Thème (présentoir ouvert)
  function ouvrirTheme(m, c) {
    const p = $("#panneau-theme");
    p.style.setProperty("--c", c.couleur);
    if (etat.cycle !== c || p.hidden) {
      $("#theme-icone").innerHTML = S.icone(c.icone);
      $("#theme-monde").textContent = m.nom + " · " + (m.decor === "palais" ? "Niche" : "Présentoir");
      $("#theme-titre").textContent = c.nom;
      $("#theme-desc").textContent = c.description || "";
      const livres = m.livres.filter((l) => l.cycle === c.id);
      $("#theme-livres").innerHTML = livres.map((l, i) =>
        '<button type="button" class="livre" data-vol="' + S.echap(cle(l)) + '" style="--i:' + i + '">' +
          '<span class="livre-couv"><img src="' + couverture(l) + '" alt="" loading="lazy"></span>' +
          '<span class="livre-vol">Vol. ' + romain(l.vol) + (l.edition ? ' · <em>' + S.echap(l.edition) + "</em>" : "") + "</span>" +
          '<span class="livre-titre">' + S.echap(l.titre) + "</span>" +
          '<span class="livre-accroche">' + S.echap(l.accroche) + "</span>" +
        "</button>").join("") || '<p class="vide">Ce présentoir attend ses premiers livres.</p>';
      $$(".livre", p).forEach((b) => b.addEventListener("click", () => aller([m.id, c.id, b.dataset.vol])));
    }
    montrer("#panneau-theme");
  }

  // Fiche livre
  function ouvrirFiche(m, c, l) {
    const p = $("#panneau-fiche");
    p.style.setProperty("--c", c.couleur);
    $("#fiche-img").src = couverture(l);
    $("#fiche-img").alt = "Couverture : " + l.titre;
    $("#fiche-meta").textContent = m.nom + " · Volume " + romain(l.vol) + " · " + c.nom;
    $("#fiche-titre").textContent = l.titre;
    const ed = $("#fiche-edition");
    ed.hidden = !l.edition;
    ed.textContent = l.edition ? "★ " + l.edition + " ★" : "";
    $("#fiche-accroche").textContent = l.accroche || "";
    $("#fiche-resume").textContent = l.resume || "";
    $("#fiche-auteur").textContent = m.auteur || "";
    $("#fiche-telecharger").href = cheminPdf(m, l);
    $("#fiche-lire").onclick = () => aller([m.id, c.id, cle(l), "lire"]);
    const freres = m.livres.filter((x) => x.cycle === c.id);
    const i = freres.indexOf(l);
    const prec = freres[i - 1], suiv = freres[i + 1];
    $("#fiche-prec").disabled = !prec;
    $("#fiche-suiv").disabled = !suiv;
    $("#fiche-prec").onclick = () => prec && aller([m.id, c.id, cle(prec)]);
    $("#fiche-suiv").onclick = () => suiv && aller([m.id, c.id, cle(suiv)]);
    montrer("#panneau-fiche");
  }

  $$(".panneau [data-fermer]").forEach((b) => b.addEventListener("click", (e) => {
    const p = e.target.closest(".panneau");
    if (p.id === "panneau-recherche") fermerPanneau("#panneau-recherche");
    else if (p.id === "panneau-fiche") aller([etat.monde.id, etat.cycle && etat.cycle.id]);
    else aller([etat.monde.id]);
  }));

  // ── Liseuse (pdf.js) ───────────────────────────────────────
  // pdf.js récent d'abord ; version plus ancienne pour les vieux navigateurs ; sinon lecteur du navigateur.
  const VERSIONS_PDFJS = ["js/vendor/", "js/vendor/ancien/"];
  const pdfjsCharges = {};
  async function chargerPdfjs(dossier) {
    if (pdfjsCharges[dossier]) return pdfjsCharges[dossier];
    const base = new URL(dossier, document.baseURI).href;
    const lib = await import(base + "pdf.min.mjs");
    lib.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.mjs";
    return (pdfjsCharges[dossier] = lib);
  }
  function detruire(x) {
    if (!x) return;
    const t = x._tache || x;
    try { if (typeof t.destroy === "function") t.destroy(); } catch (e) {}
  }
  async function ouvrirDocument(url) {
    let derniere;
    for (const dossier of VERSIONS_PDFJS) {
      try {
        const lib = await chargerPdfjs(dossier);
        const tache = lib.getDocument({ url });
        try {
          const doc = await tache.promise;
          await doc.getPage(1);
          doc._tache = tache;
          return doc;
        } catch (e) { detruire(tache); throw e; }
      } catch (e) { derniere = e; }
    }
    throw derniere;
  }

  const L = { doc: null, livre: null, zoom: 1, obs: null, rendus: new Map() };
  const ZOOMS = [0.6, 0.8, 1, 1.25, 1.5, 2];

  async function ouvrirLiseuse(m, l) {
    const p = $("#liseuse");
    if (L.livre === l && !p.hidden) return;
    fermerLiseuse(true);
    L.livre = l;
    const url = cheminPdf(m, l);
    $("#liseuse-titre").textContent = "Vol. " + romain(l.vol) + " · " + l.titre;
    $("#liseuse-telecharger").href = url;
    $("#liseuse-page").textContent = "…";
    const pages = $("#liseuse-pages");
    pages.innerHTML = '<div class="chargement"><span></span>Ouverture du livre…</div>';
    p.hidden = false;
    document.body.classList.add("bloque");
    requestAnimationFrame(() => p.classList.add("ouvert"));
    setTimeout(() => $(".liseuse-btn", p).focus({ preventScroll: true }), 50);

    try {
      const doc = await ouvrirDocument(url);
      if (L.livre !== l) { detruire(doc); return; }
      L.doc = doc;
      const p1 = await doc.getPage(1);
      const vp = p1.getViewport({ scale: 1 });
      pages.innerHTML = "";
      pages.style.setProperty("--ratio", vp.width + " / " + vp.height);
      for (let i = 1; i <= doc.numPages; i++) {
        const d = document.createElement("div");
        d.className = "page";
        d.dataset.n = i;
        pages.appendChild(d);
      }
      appliquerZoom();
      L.obs = new IntersectionObserver((entrees) => {
        entrees.forEach((e) => { if (e.isIntersecting) rendrePage(Number(e.target.dataset.n)); });
      }, { root: pages, rootMargin: "120% 0px" });
      $$(".page", pages).forEach((d) => L.obs.observe(d));
      majNumeroPage();
    } catch (err) {
      console.warn("Liseuse : bascule sur le lecteur du navigateur", err);
      if (L.livre !== l) return;
      pages.innerHTML =
        '<iframe class="liseuse-iframe" src="' + url + '" title="' + S.echap(l.titre) + '"></iframe>' +
        '<p class="liseuse-secours">Le livre ne s’affiche pas ? <a href="' + url + '" target="_blank" rel="noopener">Ouvrir le PDF dans un nouvel onglet</a></p>';
      $("#liseuse-page").textContent = "";
    }
  }

  async function rendrePage(n) {
    if (!L.doc) return;
    const doc = L.doc;
    const conteneur = $('.page[data-n="' + n + '"]', $("#liseuse-pages"));
    if (!conteneur) return;
    const largeur = Math.round(conteneur.clientWidth);
    const dejaFait = L.rendus.get(n);
    if (dejaFait && Math.abs(dejaFait - largeur) < 4) return;
    L.rendus.set(n, largeur);
    try {
      const page = await doc.getPage(n);
      if (L.doc !== doc) return;
      const base = page.getViewport({ scale: 1 });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const vp = page.getViewport({ scale: (largeur / base.width) * dpr });
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(vp.width);
      canvas.height = Math.floor(vp.height);
      await page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
      if (L.doc !== doc) return;
      conteneur.replaceChildren(canvas);
      conteneur.classList.add("rendue");
    } catch (e) {
      L.rendus.delete(n);
    }
  }

  function appliquerZoom() {
    const pages = $("#liseuse-pages");
    pages.style.setProperty("--zoom", L.zoom);
    $("#zoom-moins").disabled = L.zoom <= ZOOMS[0];
    $("#zoom-plus").disabled = L.zoom >= ZOOMS[ZOOMS.length - 1];
    if (!L.doc) return;
    // Re-rendre les pages visibles à la nouvelle taille
    const zone = pages.getBoundingClientRect();
    $$(".page", pages).forEach((d) => {
      const r = d.getBoundingClientRect();
      if (r.bottom > zone.top - zone.height && r.top < zone.bottom + zone.height) rendrePage(Number(d.dataset.n));
    });
  }
  function changerZoom(sens) {
    const pages = $("#liseuse-pages");
    const pos = pages.scrollTop / Math.max(1, pages.scrollHeight);
    const i = ZOOMS.indexOf(L.zoom) + sens;
    if (i < 0 || i >= ZOOMS.length) return;
    L.zoom = ZOOMS[i];
    appliquerZoom();
    pages.scrollTop = pos * pages.scrollHeight;
  }
  $("#zoom-moins").addEventListener("click", () => changerZoom(-1));
  $("#zoom-plus").addEventListener("click", () => changerZoom(1));

  function majNumeroPage() {
    if (!L.doc) return;
    const pages = $("#liseuse-pages");
    const milieu = pages.getBoundingClientRect().top + pages.clientHeight / 2;
    let n = 1;
    for (const d of $$(".page", pages)) {
      if (d.getBoundingClientRect().top <= milieu) n = Number(d.dataset.n); else break;
    }
    $("#liseuse-page").textContent = n + " / " + L.doc.numPages;
  }
  let attenteScroll = 0;
  $("#liseuse-pages").addEventListener("scroll", () => {
    cancelAnimationFrame(attenteScroll);
    attenteScroll = requestAnimationFrame(majNumeroPage);
  }, { passive: true });
  let attenteResize = 0;
  window.addEventListener("resize", () => {
    clearTimeout(attenteResize);
    attenteResize = setTimeout(() => { if (L.doc) appliquerZoom(); }, 250);
  });

  function fermerLiseuse(silencieux) {
    const p = $("#liseuse");
    if (L.obs) { L.obs.disconnect(); L.obs = null; }
    if (L.doc) { detruire(L.doc); L.doc = null; }
    L.livre = null;
    L.rendus.clear();
    if (p.hidden) return;
    if (silencieux) { p.hidden = true; p.classList.remove("ouvert"); return; }
    p.classList.remove("ouvert");
    setTimeout(() => {
      if (!p.classList.contains("ouvert")) { p.hidden = true; $("#liseuse-pages").innerHTML = ""; }
      majBlocage();
    }, 280);
  }
  $("#liseuse [data-fermer]").addEventListener("click", () => remonter());

  // ── Recherche ──────────────────────────────────────────────
  const index = [];
  mondes.forEach((m) => m.livres.forEach((l) => {
    const c = m.cycles.find((x) => x.id === l.cycle) || { nom: "" };
    index.push({ m, l, c, texte: sansAccent([l.titre, l.accroche, l.resume, c.nom, m.nom, l.edition, "vol " + l.vol, "volume " + l.vol, romain(l.vol)].join(" ")) });
  }));
  function chercher(q) {
    const mots = sansAccent(q).split(/\s+/).filter(Boolean);
    const res = mots.length ? index.filter((x) => mots.every((w) => x.texte.includes(w))) : index;
    $("#recherche-resultats").innerHTML = res.slice(0, 60).map((x, i) =>
      '<li><button type="button" data-i="' + index.indexOf(x) + '">' +
        '<img src="' + couverture(x.l) + '" alt="" loading="lazy">' +
        "<span><strong>" + S.echap(x.l.titre) + "</strong>" +
        "<small>" + S.echap(x.m.nom) + " · Vol. " + romain(x.l.vol) + " · " + S.echap(x.c.nom) + "</small></span>" +
      "</button></li>").join("") || '<li class="vide">Aucun volume ne correspond.</li>';
  }
  $("#recherche-champ").addEventListener("input", (e) => chercher(e.target.value));
  $("#recherche-resultats").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-i]");
    if (!b) return;
    const x = index[Number(b.dataset.i)];
    $("#panneau-recherche").hidden = true;
    $("#panneau-recherche").classList.remove("ouvert");
    aller([x.m.id, x.l.cycle, cle(x.l)]);
  });
  $("#btn-recherche").addEventListener("click", () => {
    chercher($("#recherche-champ").value);
    montrer("#panneau-recherche");
    setTimeout(() => $("#recherche-champ").focus(), 60);
  });

  $("#marque").addEventListener("click", () => aller([etat.monde.id]));

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!$("#panneau-recherche").hidden) return fermerPanneau("#panneau-recherche");
    remonter();
  });

  // ═══════════════════════════════════════════════════════════
  //  Ambiance visuelle : pluie (néon) ou poussière d'or (palais)
  // ═══════════════════════════════════════════════════════════
  const Ambiance = (function () {
    const cv = $("#ambiance");
    const ctx = cv.getContext("2d");
    let W = 0, H = 0, mode = null, parts = [], eclaboussures = [], prochainEclair = 0, anim = 0;

    function taille() {
      W = cv.width = window.innerWidth;
      H = cv.height = window.innerHeight;
      peupler();
    }
    function peupler() {
      parts = [];
      const surface = W * H / 1e6;
      if (mode === "neon") {
        const n = Math.round((reduit ? 60 : 260) * Math.min(2.2, surface));
        for (let i = 0; i < n; i++) parts.push(goutte(true));
      } else if (mode === "palais") {
        const n = Math.round((reduit ? 15 : 55) * Math.min(2, surface));
        for (let i = 0; i < n; i++) parts.push(poussiere(true));
      }
    }
    function goutte(init) {
      const z = Math.random();
      return { x: Math.random() * (W + 200) - 100, y: init ? Math.random() * H : -20 - Math.random() * 100,
        v: 9 + z * 12, l: 8 + z * 18, a: 0.12 + z * 0.35, w: z > 0.8 ? 1.4 : 1 };
    }
    function poussiere(init) {
      return { x: Math.random() * W, y: init ? Math.random() * H : H + 10, v: 0.15 + Math.random() * 0.45,
        r: 0.6 + Math.random() * 1.8, p: Math.random() * Math.PI * 2, d: (Math.random() - 0.5) * 0.3 };
    }
    function image(t) {
      ctx.clearRect(0, 0, W, H);
      if (mode === "neon") {
        ctx.lineCap = "round";
        for (const g of parts) {
          ctx.strokeStyle = "rgba(190,215,255," + g.a + ")";
          ctx.lineWidth = g.w;
          ctx.beginPath();
          ctx.moveTo(g.x, g.y);
          ctx.lineTo(g.x - g.l * 0.18, g.y + g.l);
          ctx.stroke();
          g.y += g.v; g.x -= g.v * 0.18;
          if (g.y > H * (0.78 + Math.random() * 0.22)) {
            if (Math.random() < 0.35 && eclaboussures.length < 80) eclaboussures.push({ x: g.x, y: g.y, r: 0, a: 0.5 });
            Object.assign(g, goutte(false));
          }
        }
        for (let i = eclaboussures.length - 1; i >= 0; i--) {
          const s = eclaboussures[i];
          ctx.strokeStyle = "rgba(170,200,255," + s.a + ")";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(s.x, s.y, s.r * 2.2, s.r * 0.6, 0, 0, Math.PI * 2);
          ctx.stroke();
          s.r += 0.45; s.a -= 0.03;
          if (s.a <= 0) eclaboussures.splice(i, 1);
        }
        if (!reduit && t > prochainEclair) {
          if (prochainEclair) eclair();
          prochainEclair = t + 14000 + Math.random() * 26000;
        }
      } else if (mode === "palais") {
        for (const p of parts) {
          p.p += 0.02;
          const a = 0.35 + Math.sin(p.p) * 0.3;
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          g.addColorStop(0, "rgba(255,214,140," + a + ")");
          g.addColorStop(1, "rgba(255,214,140,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
          ctx.fill();
          p.y -= p.v; p.x += p.d + Math.sin(p.p * 0.7) * 0.2;
          if (p.y < -10) Object.assign(p, poussiere(false));
        }
      }
      anim = requestAnimationFrame(image);
    }
    function eclair() {
      const e = $("#eclair");
      e.classList.remove("flash");
      void e.offsetWidth;
      e.classList.add("flash");
      Son.tonnerre();
    }
    window.addEventListener("resize", taille);
    document.addEventListener("visibilitychange", () => {
      cancelAnimationFrame(anim);
      if (!document.hidden && mode) anim = requestAnimationFrame(image);
    });
    return {
      mode(m) {
        mode = m;
        eclaboussures = [];
        prochainEclair = 0;
        taille();
        cancelAnimationFrame(anim);
        anim = requestAnimationFrame(image);
      }
    };
  })();

  // ═══════════════════════════════════════════════════════════
  //  Ambiance sonore (générée, aucun fichier audio)
  // ═══════════════════════════════════════════════════════════
  const Son = (function () {
    let ac = null, actif = false, mode = null, sortie = null, noeuds = [];
    function bruit(type) {
      const n = ac.sampleRate * 3, buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < n; i++) {
        const w = Math.random() * 2 - 1;
        if (type === "brun") { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w;
      }
      const s = ac.createBufferSource();
      s.buffer = buf; s.loop = true;
      return s;
    }
    function arreter() {
      noeuds.forEach((n) => { try { n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} });
      noeuds = [];
    }
    function construire() {
      arreter();
      if (!ac || !actif) return;
      if (mode === "neon") {
        const pluie = bruit("blanc");
        const hp = ac.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 400;
        const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 5200;
        const g = ac.createGain(); g.gain.value = 0.16;
        pluie.connect(hp).connect(lp).connect(g).connect(sortie);
        const ville = bruit("brun");
        const g2 = ac.createGain(); g2.gain.value = 0.35;
        ville.connect(g2).connect(sortie);
        pluie.start(); ville.start();
        noeuds.push(pluie, ville, hp, lp, g, g2);
      } else {
        const eau = bruit("blanc");
        const bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 1400; bp.Q.value = 0.7;
        const g = ac.createGain(); g.gain.value = 0.05;
        eau.connect(bp).connect(g).connect(sortie);
        eau.start();
        noeuds.push(eau, bp, g);
        [110, 164.8, 220].forEach((f, i) => {
          const o = ac.createOscillator(); o.type = "sine"; o.frequency.value = f;
          const og = ac.createGain(); og.gain.value = 0.018 / (i + 1);
          const lfo = ac.createOscillator(); lfo.frequency.value = 0.05 + i * 0.03;
          const lg = ac.createGain(); lg.gain.value = 0.01 / (i + 1);
          lfo.connect(lg).connect(og.gain);
          o.connect(og).connect(sortie);
          o.start(); lfo.start();
          noeuds.push(o, og, lfo, lg);
        });
      }
    }
    const btn = $("#btn-son");
    btn.addEventListener("click", () => {
      actif = !actif;
      btn.setAttribute("aria-pressed", String(actif));
      btn.classList.toggle("actif", actif);
      if (actif && !ac) {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        sortie = ac.createGain(); sortie.gain.value = 0.9; sortie.connect(ac.destination);
      }
      if (ac && ac.state === "suspended") ac.resume();
      construire();
    });
    return {
      mode(m) { mode = m; construire(); },
      tonnerre() {
        if (!ac || !actif || mode !== "neon") return;
        const s = bruit("brun");
        const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 180;
        const g = ac.createGain();
        const t = ac.currentTime + 0.6;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1.6, t + 0.15); g.gain.exponentialRampToValueAtTime(0.001, t + 3.5);
        s.connect(lp).connect(g).connect(sortie);
        s.start(t); s.stop(t + 3.6);
      }
    };
  })();

  // ── Démarrage ──────────────────────────────────────────────
  window.addEventListener("hashchange", appliquer);
  if (!location.hash) history.replaceState(null, "", "#/" + mondes[0].id);
  appliquer();
})();
