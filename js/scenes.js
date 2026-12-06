/*
 * Décors des mondes. Chaque décor reçoit un monde du catalogue
 * et renvoie le HTML de sa scène. Les présentoirs (thèmes) et les
 * portails vers les autres mondes sont générés à partir des données.
 */
(function () {
  "use strict";

  // ── Icônes des thèmes (24×24, tracés) ──────────────────────
  const ICONES = {
    esprit:  '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3.2"/>',
    vivant:  '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l7-7"/>',
    terre:   '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/>',
    cosmos:  '<circle cx="12" cy="12" r="5"/><ellipse cx="12" cy="12" rx="10.5" ry="3.6" transform="rotate(-22 12 12)"/>',
    corps:   '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M6 12h3l1.5-2.5 2 5 1.5-2.5h4"/>',
    histoire:'<path d="M12 4l9 15H3z"/><path d="M8.5 13.5h7M7 16.5h10"/>',
    matiere: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)"/>',
    guerres: '<path d="M5 4l10 10M4 7l3-3M13 16l3 3 2-2-3-3M19 4L9 14M20 7l-3-3M11 16l-3 3-2-2 3-3"/>',
    signes:  '<path d="M12 2.5l2.8 6.7 6.7 2.8-6.7 2.8L12 21.5l-2.8-6.7L2.5 12l6.7-2.8z"/><circle cx="12" cy="12" r="2.4"/>',
    defaut:  '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M9 8h6M9 11.5h6"/>'
  };
  function icone(nom) {
    return '<svg class="icone" viewBox="0 0 24 24" aria-hidden="true">' + (ICONES[nom] || ICONES.defaut) + "</svg>";
  }

  // ── Utilitaires ────────────────────────────────────────────
  function echap(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function aleatoire(graine) {
    let s = graine >>> 0;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  }
  function couverture(livre) { return "couvertures/" + livre.fichier + ".jpg"; }
  function livresDu(monde, cycleId) { return monde.livres.filter((l) => l.cycle === cycleId); }
  function pluriel(n, mot) { return n + " " + mot + (n > 1 ? "s" : ""); }

  // ── Portails vers les autres mondes ────────────────────────
  function portails(mondeActuel, tous) {
    return tous.filter((m) => m.id !== mondeActuel.id).map((m) => {
      const forme = m.decor === "palais" ? "portail-palais" : "portail-neon";
      const signe = m.decor === "palais"
        ? '<span class="portail-signe ar" lang="ar">' + echap(m.nomArabe || m.nom) + "</span>"
        : '<span class="portail-signe">' + echap(m.nom) + "</span>";
      return '<button type="button" class="portail ' + forme + '" data-monde="' + echap(m.id) + '">' +
        '<span class="portail-arche"><span class="portail-lumiere"></span>' + signe + "</span>" +
        '<span class="portail-texte"><strong>' + echap(m.nom) + "</strong><small>" + echap(m.portail || "Entrer") + "</small></span>" +
        "</button>";
    }).join("");
  }

  // ═══════════════════════════════════════════════════════════
  //  DÉCOR « NEON » : un quartier la nuit, sous la pluie
  // ═══════════════════════════════════════════════════════════
  function skyline(graine, plan) {
    const r = aleatoire(graine);
    const W = 1800, H = 700;
    let x = -20, svg = "";
    while (x < W) {
      const w = 70 + r() * 150;
      const h = (plan === "loin" ? 260 : 180) + r() * (plan === "loin" ? 380 : 300);
      const y = H - h;
      svg += '<rect class="immeuble" x="' + x.toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + h.toFixed(0) + '"/>';
      if (r() > 0.6) {
        svg += '<rect class="immeuble" x="' + (x + w * 0.3).toFixed(0) + '" y="' + (y - 26).toFixed(0) + '" width="' + (w * 0.3).toFixed(0) + '" height="26"/>';
        if (r() > 0.5) svg += '<line class="antenne" x1="' + (x + w * 0.45).toFixed(0) + '" y1="' + (y - 26) + '" x2="' + (x + w * 0.45).toFixed(0) + '" y2="' + (y - 70) + '"/>';
      }
      const pas = plan === "loin" ? 16 : 22;
      for (let fy = y + 18; fy < H - 20; fy += pas + 6) {
        for (let fx = x + 10; fx < x + w - 14; fx += pas) {
          const t = r();
          if (t > 0.78) {
            const cls = t > 0.95 ? "fenetre froide" : t > 0.985 ? "fenetre rose" : "fenetre";
            svg += '<rect class="' + cls + '" x="' + fx.toFixed(0) + '" y="' + fy.toFixed(0) + '" width="' + (pas * 0.5).toFixed(0) + '" height="' + (pas * 0.7).toFixed(0) + '"/>';
          }
        }
      }
      x += w + (plan === "loin" ? 4 : 10 + r() * 30);
    }
    return '<svg class="ville ville-' + plan + '" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' + svg + "</svg>";
  }

  function presentoirsNeon(monde) {
    return monde.cycles.map((c) => {
      const livres = livresDu(monde, c.id);
      const pile = livres.slice(0, 3).map((l, i) =>
        '<img src="' + couverture(l) + '" alt="" loading="lazy" style="--i:' + i + '">').join("");
      return '<button type="button" class="presentoir" data-cycle="' + echap(c.id) + '" style="--c:' + echap(c.couleur) + '">' +
        '<span class="presentoir-neon">' + icone(c.icone) + "<span>" + echap(c.nom) + "</span></span>" +
        '<span class="presentoir-pile">' + pile + "</span>" +
        '<span class="presentoir-compte">' + pluriel(livres.length, "volume") + "</span>" +
        "</button>";
    }).join("");
  }

  function decorNeon(monde, tous) {
    const [a, ...b] = monde.nom.split(" ");
    return '' +
      '<section class="monde monde-neon">' +
        '<div class="ciel"><div class="halo-lune"></div><div class="brume"></div></div>' +
        skyline(7, "loin") +
        skyline(42, "proche") +
        '<div class="enseignes" aria-hidden="true">' +
          '<span class="enseigne e-hotel">HÔTEL</span>' +
          '<span class="enseigne e-cafe">café</span>' +
          '<span class="enseigne e-croix">✚</span>' +
          '<span class="enseigne e-nuit">24/24</span>' +
          '<span class="enseigne e-ramen">夜</span>' +
        "</div>" +
        '<div class="rue" aria-hidden="true">' +
          '<div class="rue-reflets"></div>' +
          '<div class="lampadaire l1"><span></span></div><div class="lampadaire l2"><span></span></div>' +
        "</div>" +
        '<div class="avant-plan">' +
          '<p class="accueil">' + echap(monde.accueil) + "</p>" +
          '<div class="kiosque">' +
            '<div class="kiosque-enseigne"><span class="neon-a">' + echap(a) + '</span><span class="neon-b">' + echap(b.join(" ")) + "</span></div>" +
            '<div class="kiosque-toit"></div>' +
            '<div class="kiosque-store"></div>' +
            '<div class="kiosque-facade">' +
              '<div class="ampoule" aria-hidden="true"></div>' +
              '<div class="presentoirs">' + presentoirsNeon(monde) + "</div>" +
              '<div class="comptoir" aria-hidden="true">' +
                '<div class="journaux"><i></i><i></i><i></i></div>' +
                '<div class="ardoise">ouvert<br>toute la nuit</div>' +
                '<div class="chat"><span class="chat-yeux"></span></div>' +
                '<div class="tasse"><span class="vapeur"></span></div>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="portails">' + portails(monde, tous) + "</div>" +
        "</div>" +
      "</section>";
  }

  // ═══════════════════════════════════════════════════════════
  //  DÉCOR « PALAIS » : arcades, zellige, lanternes, échoppe
  // ═══════════════════════════════════════════════════════════
  const ZELLIGE = '' +
    '<pattern id="zellige" width="60" height="60" patternUnits="userSpaceOnUse">' +
      '<rect width="60" height="60" fill="#14365a"/>' +
      '<g transform="translate(30 30)">' +
        '<rect x="-17" y="-17" width="34" height="34" fill="#e9d7ae"/>' +
        '<rect x="-17" y="-17" width="34" height="34" fill="#e9d7ae" transform="rotate(45)"/>' +
        '<rect x="-11" y="-11" width="22" height="22" fill="#1f7a7a"/>' +
        '<rect x="-11" y="-11" width="22" height="22" fill="#1f7a7a" transform="rotate(45)"/>' +
        '<circle r="5" fill="#b8492f"/>' +
      "</g>" +
      '<g fill="#b8492f"><circle cx="0" cy="0" r="4"/><circle cx="60" cy="0" r="4"/><circle cx="0" cy="60" r="4"/><circle cx="60" cy="60" r="4"/></g>' +
    "</pattern>";

  function arcade() {
    const W = 1800, H = 760, n = 5, pas = W / n, larg = 230, base = 300, sol = 660;
    let trous = "", contours = "", lanternes = "";
    for (let i = 0; i < n; i++) {
      const cx = pas * (i + 0.5), x0 = cx - larg / 2, x1 = cx + larg / 2, rr = larg * 0.58;
      const d = "M" + x0 + " " + sol + " L" + x0 + " " + base + " A" + rr + " " + rr + " 0 1 1 " + x1 + " " + base + " L" + x1 + " " + sol + " Z";
      trous += d + " ";
      contours += '<path class="arc-contour" d="' + d + '"/>';
      const haut = base - rr - Math.sqrt(rr * rr - (larg / 2) * (larg / 2)) + 4;
      const fil = 90 + (i % 2) * 40;
      lanternes +=
        '<g class="lanterne" style="--d:' + (i * 0.7).toFixed(1) + 's">' +
          '<line x1="' + cx + '" y1="' + haut.toFixed(0) + '" x2="' + cx + '" y2="' + (haut + fil).toFixed(0) + '"/>' +
          '<circle class="lanterne-halo" cx="' + cx + '" cy="' + (haut + fil + 34).toFixed(0) + '" r="95"/>' +
          '<path class="lanterne-corps" d="M' + (cx - 10) + " " + (haut + fil) + " h20 l14 18 v34 l-14 18 h-20 l-14 -18 v-34z" + '" />' +
          '<path class="lanterne-jour" d="M' + (cx - 6) + " " + (haut + fil + 10) + " h12 l8 10 v28 l-8 10 h-12 l-8 -10 v-28z" + '" />' +
          '<path class="lanterne-cuivre" d="M' + (cx - 12) + " " + (haut + fil) + " h24 M" + (cx - 12) + " " + (haut + fil + 70) + " h24 M" + cx + " " + (haut + fil + 70) + " v10" + '"/>' +
        "</g>";
    }
    return '<svg class="arcade" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      "<defs>" + ZELLIGE +
        '<linearGradient id="mur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2148"/><stop offset=".55" stop-color="#5a2f3f"/><stop offset="1" stop-color="#2a1522"/></linearGradient>' +
        '<radialGradient id="halo"><stop offset="0" stop-color="#ffcf73" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf73" stop-opacity="0"/></radialGradient>' +
      "</defs>" +
      '<path fill="url(#mur)" fill-rule="evenodd" d="M0 0 H' + W + " V" + H + " H0 Z " + trous + '"/>' +
      '<clipPath id="mur-clip"><path clip-rule="evenodd" d="M0 0 H' + W + " V" + H + " H0 Z " + trous + '"/></clipPath>' +
      '<rect y="' + (sol - 96) + '" width="' + W + '" height="96" fill="url(#zellige)" opacity=".9" clip-path="url(#mur-clip)"/>' +
      '<rect y="' + (sol - 100) + '" width="' + W + '" height="4" fill="#d9a45a" opacity=".7" clip-path="url(#mur-clip)"/>' +
      '<rect y="30" width="' + W + '" height="34" fill="url(#zellige)" opacity=".75"/>' +
      '<rect y="64" width="' + W + '" height="3" fill="#d9a45a" opacity=".8"/>' +
      '<rect y="27" width="' + W + '" height="3" fill="#d9a45a" opacity=".8"/>' +
      contours +
      '<rect y="' + sol + '" width="' + W + '" height="' + (H - sol) + '" fill="#1c0f1b"/>' +
      lanternes +
    "</svg>";
  }

  function palaisLointain() {
    return '<svg class="palais-loin" viewBox="0 0 1800 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
      '<g class="silhouette">' +
        '<rect x="300" y="300" width="1200" height="200"/>' +
        '<path d="M620 300 a180 180 0 0 1 360 0z"/>' +
        '<path d="M800 120 q0 -60 0 -80 q0 20 0 80" />' +
        '<rect x="420" y="230" width="140" height="270"/><path d="M420 230 a70 70 0 0 1 140 0z"/>' +
        '<rect x="1040" y="230" width="140" height="270"/><path d="M1040 230 a70 70 0 0 1 140 0z"/>' +
        '<rect x="1300" y="90" width="58" height="410"/><rect x="1290" y="150" width="78" height="14"/><path d="M1300 90 l29 -50 l29 50z"/>' +
        '<rect x="200" y="360" width="200" height="140"/><rect x="1400" y="360" width="250" height="140"/>' +
      "</g>" +
      '<g class="fenetres-palais">' +
        [470, 500, 1090, 1120, 700, 760, 820, 880, 1322].map((x, i) => '<rect x="' + x + '" y="' + (i === 8 ? 200 : i > 3 ? 360 : 300) + '" width="14" height="26" rx="7"/>').join("") +
      "</g>" +
      '<circle class="croissant-reflet" cx="800" cy="40" r="3"/>' +
    "</svg>";
  }

  function nichesPalais(monde) {
    const niches = monde.cycles.map((c) => {
      const livres = livresDu(monde, c.id);
      const pile = livres.slice(0, 3).map((l, i) => '<img src="' + couverture(l) + '" alt="" loading="lazy" style="--i:' + i + '">').join("");
      return '<button type="button" class="niche" data-cycle="' + echap(c.id) + '" style="--c:' + echap(c.couleur) + '">' +
        '<span class="niche-arc"><span class="niche-livres">' + pile + "</span></span>" +
        '<span class="niche-nom">' + icone(c.icone) + "<span>" + echap(c.nom) + "</span></span>" +
        '<span class="niche-compte">' + pluriel(livres.length, "volume") + "</span>" +
        "</button>";
    });
    // Niches décoratives tant qu'il y a peu de thèmes
    const objets = ["vase", "theiere", "lanterne-niche", "encrier"];
    let k = 0;
    while (niches.length < 4) {
      niches.splice(niches.length % 2 === 0 ? 0 : niches.length, 0,
        '<div class="niche niche-deco" aria-hidden="true"><span class="niche-arc"><span class="objet ' + objets[k++ % objets.length] + '"></span></span><span class="niche-nom"><span>bientôt</span></span></div>');
    }
    return niches.join("");
  }

  function decorPalais(monde, tous) {
    return '' +
      '<section class="monde monde-palais">' +
        '<div class="ciel-palais"><div class="etoiles"></div><div class="etoiles e2"></div><div class="croissant"></div></div>' +
        palaisLointain() +
        arcade() +
        '<div class="sol-palais" aria-hidden="true"></div>' +
        '<div class="avant-plan">' +
          '<p class="accueil">' + echap(monde.accueil) + "</p>" +
          '<div class="echoppe">' +
            '<div class="echoppe-fronton">' +
              (monde.nomArabe ? '<span class="fronton-ar" lang="ar">' + echap(monde.nomArabe) + "</span>" : "") +
              '<span class="fronton-lat">' + echap(monde.nom) + "</span>" +
            "</div>" +
            '<div class="echoppe-auvent"></div>' +
            '<div class="echoppe-facade">' +
              '<div class="niches">' + nichesPalais(monde) + "</div>" +
              '<div class="etal" aria-hidden="true">' +
                '<div class="tapis"></div>' +
                '<div class="plateau"><span class="theiere-etal"></span><span class="verre"></span><span class="verre v2"></span></div>' +
                '<div class="encens"><span class="fumee"></span></div>' +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="portails">' + portails(monde, tous) + "</div>" +
        "</div>" +
      "</section>";
  }

  window.SCENES = { neon: decorNeon, palais: decorPalais, icone: icone, echap: echap };
})();
