// =====================================================
//  WALD UND HAFEN
//  Hebel, Dienstpfeife, Weltkarte, Bandana, Wald-Gegner
// =====================================================

for (const k in BILDER_WALD) { BILDER[k] = BILDER_WALD[k]; FERTIG[k] = baueBild(BILDER_WALD[k]); }

// ---------- Neue Kacheln ----------
Object.assign(KACHELN, {
  "^": { bild: "weg", fest: false, tuer: true },                                   // Waldweg (Übergang)
  "F": { bild: "wfelsen", fest: true, untergrund: "gras", hebel: "felsen", sprich: "felsen" },
  "J": { bild: "wbaumstamm", fest: true, untergrund: "gras", hebel: "stamm", sprich: "baumstamm" },
  "X": { bild: "wdornen", fest: true, sprich: "dornen" },
  "E": { bild: "wfuchsbau", fest: true, sprich: "fuchsbau" },
  "q": { bild: "whohesgras", fest: false },
  "i": { bild: "wpilze", fest: true },
  "I": { bild: "wgrosspilz", fest: true },
  "#": { bild: "wnebel", fest: true, sprich: "nebel" },
  "*": { bild: "wglitzer", fest: false },
  "§": { bild: "schild", fest: true, untergrund: "gras", sprich: "baustelle" },
  "@": { bild: "wgras", fest: true },                                              // unter der Mühle
  "µ": { bild: "wgras", fest: true, sprich: "muehle" },                            // Mühlentür
  "Ö": { bild: "wasser", fest: true },                                             // Boot im Wasser
  "ß": { bild: "stand", fest: true, untergrund: "sand", sprich: "stand" },         // Marktstand
});

// Im Wald sehen die Kacheln anders aus
GEBIETS_BILDER.wald = {
  ".": "wgras", "f": "wblumen", "p": "wweg", "^": "wweg", "T": "wbaum", "K": "wkrone",
  "R": "wstumpf", "B": "wbusch",
  boden: { gras: "wgras", weg: "wweg", sand: "sand" },
};
const _bildFuerKachelAlt = bildFuerKachel;
bildFuerKachel = function (kachel, k, s, z, wasserBild) {
  if (k[z][s] === "#") return Math.floor(bildZaehler / 30) % 2 === 0 ? "wnebel" : "wnebel2";
  return _bildFuerKachelAlt(kachel, k, s, z, wasserBild);
};
function bodenSkin(name) {
  const skin = GEBIETS_BILDER[ort.gebiet];
  return (skin && skin.boden && skin.boden[name]) || name;
}

Object.assign(GADGET_INFO, {
  hebel: { bild: "iconHebel", name: "HEBEL" },
  pfeife: { bild: "iconPfeife", name: "PFEIFE" },
  karte: { bild: "iconKarte", name: "KARTE" },
  bandana: { bild: "iconBandana", name: "BANDANA" },
  glas: { get bild() { return spielstand && spielstand.flags.probe ? "iconGlasVoll" : "iconGlas"; }, name: "GLAS" },
});
GEGENSTAND_BILD.pfeife = "iconPfeife";

// ---------- Gegner im Wald ----------
Object.assign(GEGNER_ARTEN, {
  hoernchen: { leben: 1, schaden: 1 },
  wildschwein: { leben: 2, schaden: 1 },
  pilz: { leben: 1, schaden: 1 },
  igel: { leben: 1, schaden: 1 },
  maulwurf: { leben: 2, schaden: 1 },
  laubhaufen: { leben: 1, schaden: 1 },
});
const WALD_GEGNER = ["hoernchen", "wildschwein", "pilz", "igel", "maulwurf", "laubhaufen"];
const WALD_HARMLOS = ["unten", "guckt", "runter", "ruhe"];

function waldGegnerStart(g) {
  if (g.typ === "maulwurf") { g.zustand = "unten"; g.uhr = 60 + Math.floor(Math.random() * 80); }
  if (g.typ === "laubhaufen") g.zustand = "ruhe";
  if (g.typ === "hoernchen") g.wurf = 90 + Math.floor(Math.random() * 90);
}

function waldVerwundbar(g) {
  if (g.typ === "wildschwein") return g.zustand !== "rennt";
  if (g.typ === "igel") return g.zustand === "benommen";
  if (g.typ === "maulwurf") return g.zustand === "oben" || g.zustand === "wirft";
  return true;
}

// Igel rollt sich bei einem Schlag zusammen und kullert weg
function waldNichtVerwundbar(g, richtX, richtY) {
  if (g.typ === "igel" && g.zustand !== "kugel") {
    g.zustand = "kugel"; g.uhr = 90;
    g.dx = (richtX || 0) * 2; g.dy = (richtY || 0) * 2;
  }
}

function zuGolda(g) { return { x: golda.x - g.x, y: golda.y - g.y }; }

function bewegeWaldGegner(g, gx, gy, ex, ey) {
  const r = RICHTUNG[g.richtung];
  const abstand = Math.hypot(gx - ex, gy - ey);
  if (g.typ === "hoernchen") {
    if (g.zustand === "wirft") {
      if (g.uhr === 12) {
        const dx = gx - ex, dy = gy - ey, len = Math.hypot(dx, dy) || 1;
        geschosse.push({ art: "nuss", x: ex - 4, y: ey - 6, dx: dx / len * 1.4, dy: dy / len * 1.4, zeit: 150 });
      }
      if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 60; g.wurf = 120 + Math.floor(Math.random() * 100); }
      return;
    }
    bummeln(g, 0.7);
    if (--g.wurf <= 0 && abstand < 100) {
      g.zustand = "wirft"; g.uhr = 34;
      g.richtung = richtungZu(gx - ex, gy - ey);
    }
  } else if (g.typ === "wildschwein") {
    if (g.zustand === "scharrt") { if (g.uhr <= 0) { g.zustand = "rennt"; g.uhr = 140; } return; }
    if (g.zustand === "rennt") {
      if (!gegnerSchritt(g, r.x * 2.2, r.y * 2.2)) { g.zustand = "benommen"; g.uhr = 110; beben = 8; }
      else if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 60; }
      return;
    }
    if (g.zustand === "benommen") { if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 60; } return; }
    bummeln(g, 0.5);
    const inReihe = Math.abs(gy - ey) < 8 || Math.abs(gx - ex) < 8;
    if (inReihe && abstand < 110 && g.uhr % 4 === 0) {
      g.richtung = richtungZu(gx - ex, gy - ey);
      g.zustand = "scharrt"; g.uhr = 50;
    }
  } else if (g.typ === "pilz") {
    if (g.hupf > 0) {
      g.hupf--;
      if (!gegnerSchritt(g, g.dx, g.dy)) { g.dx = 0; g.dy = 0; }
      if (g.hupf === 0) {
        // Landung: Sporenwolke
        g.gelandet = 12;
        const s = Math.floor(ex / KACHEL), z = Math.floor((g.y + 12) / KACHEL);
        const sporen = lachen.filter((l) => l.art === "sporen");
        if (sporen.length >= 4) lachen.splice(lachen.indexOf(sporen[0]), 1);
        if (!lachen.some((l) => l.s === s && l.z === z)) lachen.push({ art: "sporen", s, z, zeit: 300 });
      }
    } else if (--g.warten <= 0) {
      let rx = Math.sign(gx - ex), ry = Math.sign(gy - ey);
      if (Math.random() < 0.5) rx = 0; else ry = 0;
      if (Math.random() < 0.4) { const rr = Object.values(RICHTUNG)[Math.floor(Math.random() * 4)]; rx = rr.x; ry = rr.y; }
      g.dx = rx * 0.8; g.dy = ry * 0.8; g.hupf = 24;
      g.warten = 50 + Math.floor(Math.random() * 50);
    }
    if (g.gelandet > 0) g.gelandet--;
  } else if (g.typ === "igel") {
    if (g.zustand === "kugel") {
      if (!gegnerSchritt(g, g.dx, 0)) g.dx = -g.dx;
      if (!gegnerSchritt(g, 0, g.dy)) g.dy = -g.dy;
      if (g.uhr <= 0) { g.zustand = "benommen"; g.uhr = 80; }
      return;
    }
    if (g.zustand === "benommen") { if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 60; } return; }
    bummeln(g, 0.4);
  } else if (g.typ === "maulwurf") {
    if (g.uhr > 0) return;
    if (g.zustand === "unten") { g.zustand = "guckt"; g.uhr = 25; }
    else if (g.zustand === "guckt") { g.zustand = "oben"; g.uhr = 100; }
    else if (g.zustand === "oben") {
      g.zustand = "wirft"; g.uhr = 24;
      g.richtung = gx < ex ? "links" : "rechts";
      const dx = gx - ex, dy = gy - ey, len = Math.hypot(dx, dy) || 1;
      geschosse.push({ art: "erdklumpen", x: ex - 3, y: ey - 6, dx: dx / len * 1.2, dy: dy / len * 1.2, zeit: 150 });
    } else if (g.zustand === "wirft") { g.zustand = "runter"; g.uhr = 20; }
    else if (g.zustand === "runter") {
      g.zustand = "unten"; g.uhr = 90 + Math.floor(Math.random() * 80);
      // manchmal woanders wieder auftauchen
      if (Math.random() < 0.5) {
        for (let i = 0; i < 20; i++) {
          const s = 1 + Math.floor(Math.random() * 8), z = 1 + Math.floor(Math.random() * 6);
          const k = KACHELN[kachelZeichen(s, z)];
          if (k && !k.fest && !k.tuer && Math.hypot(s * KACHEL - golda.x, z * KACHEL - golda.y) > 40) { g.x = s * KACHEL; g.y = z * KACHEL; break; }
        }
      }
    }
  } else if (g.typ === "laubhaufen") {
    if (g.zustand === "ruhe") {
      if (abstand < 28) { g.zustand = "alarm"; g.uhr = 30; }
      return;
    }
    if (g.zustand === "alarm") { if (g.uhr <= 0) g.zustand = "jagt"; return; }
    // jagt: stapft langsam hinter Golda her
    const dx = gx - ex, dy = gy - ey;
    g.richtung = richtungZu(dx, dy);
    if (Math.abs(dx) > 2) gegnerSchritt(g, Math.sign(dx) * 0.6, 0);
    if (Math.abs(dy) > 2) gegnerSchritt(g, 0, Math.sign(dy) * 0.6);
  }
}

// Welches Bild zeigt ein Wald-Gegner gerade?
function waldGegnerBild(g, lauf) {
  const seitlich = g.richtung === "links" || g.richtung === "rechts";
  const links = g.richtung === "links";
  let bild, spiegeln = false, dy = 0;
  if (g.typ === "hoernchen") {
    if (g.zustand === "wirft") { bild = g.uhr > 18 ? "hoernchen_alarm" : "hoernchen_wirft"; spiegeln = links; }
    else if (seitlich) { bild = lauf ? "hoernchen_rechts1" : "hoernchen_rechts2"; spiegeln = links; }
    else bild = g.richtung === "oben" ? "hoernchen_oben" : "hoernchen_unten";
  } else if (g.typ === "wildschwein") {
    if (g.zustand === "scharrt") { bild = seitlich ? "schwein_scharrt" : "schwein_" + g.richtung + "1"; spiegeln = links; dy = lauf; }
    else if (g.zustand === "rennt") { bild = seitlich ? "schwein_rennt" : "schwein_" + g.richtung + (lauf ? "1" : "2"); spiegeln = links; }
    else if (g.zustand === "benommen") { bild = seitlich ? "schwein_rechts1" : "schwein_" + g.richtung + "1"; spiegeln = links; }
    else { bild = seitlich ? "schwein_rechts" + (lauf ? "1" : "2") : "schwein_" + g.richtung + (lauf ? "1" : "2"); spiegeln = links; }
  } else if (g.typ === "pilz") {
    if (g.hupf > 0) { bild = "pilz_sprung"; dy = -Math.round(Math.sin((24 - g.hupf) / 24 * Math.PI) * 6); }
    else if (g.gelandet > 0) bild = "pilz_land";
    else bild = Math.floor(bildZaehler / 25) % 2 ? "pilz_1" : "pilz_2";
  } else if (g.typ === "igel") {
    if (g.zustand === "kugel") bild = Math.floor(bildZaehler / 6) % 2 ? "igel_kugel1" : "igel_kugel2";
    else if (g.zustand === "benommen") bild = "igel_unten1";
    else bild = "igel_" + g.richtung + (lauf ? "1" : "2");
  } else if (g.typ === "maulwurf") {
    bild = { unten: "maulwurf_huegel", guckt: "maulwurf_guckt", oben: "maulwurf_oben", wirft: "maulwurf_wirft", runter: "maulwurf_halb" }[g.zustand] || "maulwurf_huegel";
    spiegeln = g.zustand === "wirft" && links;
  } else if (g.typ === "laubhaufen") {
    if (g.zustand === "ruhe") bild = "laub_ruhe";
    else if (g.zustand === "alarm") bild = "laub_auf";
    else bild = lauf ? "laub_lauf1" : "laub_lauf2";
  }
  return { bild, spiegeln, dy };
}

// Golda wird in einer Sporenwolke langsamer
function goldaGebremst() {
  const l = lacheBei(golda.x + 8, golda.y + 12);
  return l && l.art === "sporen" && bildZaehler % 2 === 0;
}

// ---------- Hebel ----------
let rollen = [];   // Felsen / Baumstämme, die gerade wegrollen

function aktualisiereWald() {
  if (golda.hebel > 0) {
    golda.hebel--;
    if (golda.hebel === 10) hebelWirkt();
  }
  for (const e of rollen) { e.x += e.dx; e.y += e.dy; e.zeit--; if (e.zeit === 0 && e.puff) puffAn(Math.round(e.x), Math.round(e.y)); if (e.zeit === 0 && e.ende) e.ende(); }
  rollen = rollen.filter((e) => e.zeit > 0);
}

function hebelWirkt() {
  const z = golda.hebelZiel, r = RICHTUNG[golda.richtung];
  if (!z) return;
  const k = KACHELN[z.zeichen];
  if (!k || !k.hebel) { puffAn(z.s * KACHEL, z.z * KACHEL); return; }
  if (k.hebel === "stamm") {
    // Baumstamm rollt davon und ist weg
    spielstand.gesprengt.push(ortSchluessel(z.s, z.z));
    setzeKachel(z.s, z.z, bodenNachSprengen(ort.gebiet));
    rollen.push({ bild: "wbaumstamm", x: z.s * KACHEL, y: z.z * KACHEL, dx: r.x * 1.5, dy: r.y * 1.5, zeit: 40, puff: true });
    speichern();
    return;
  }
  // Felsen: eine Kachel weiter, wenn dort Platz ist
  const s2 = z.s + r.x, z2 = z.z + r.y;
  const ziel = KACHELN[kachelZeichen(s2, z2)];
  const besetzt = gegner.some((g) => Math.floor((g.x + 8) / KACHEL) === s2 && Math.floor((g.y + 8) / KACHEL) === z2);
  if (!ziel || ziel.fest || ziel.tuer || besetzt || s2 <= 0 || z2 <= 0 || s2 >= SPALTEN - 1 || z2 >= ZEILEN - 1) {
    beben = 8;   // klemmt
    return;
  }
  const boden = ort.gebiet === "wald" || GEBIETE[ort.gebiet].art !== "dungeon" ? "." : "d";
  spielstand.verschoben = spielstand.verschoben || [];
  spielstand.verschoben.push([ort.gebiet, ort.bx, ort.by, z.s, z.z, s2, z2, boden].join(":"));
  setzeKachel(z.s, z.z, boden);
  rollen.push({ bild: "wfelsen", x: z.s * KACHEL, y: z.z * KACHEL, dx: r.x * 16 / 10, dy: r.y * 16 / 10, zeit: 10,
                ende: () => setzeKachel(s2, z2, "F") });
  speichern();
}

// Verschobene Felsen bleiben, wo sie sind
function wendeVerschobenAn(k, gebiet, bx, by) {
  for (const e of spielstand.verschoben || []) {
    const t = e.split(":");
    if (t[0] !== gebiet || Number(t[1]) !== bx || Number(t[2]) !== by) continue;
    k[Number(t[4])][Number(t[3])] = t[7];
    k[Number(t[6])][Number(t[5])] = "F";
  }
}

function zeichneWald() {
  // Mühle, Boot usw.
  for (const e of rollen) {
    ctx.drawImage(FERTIG[e.bild], Math.round(e.x), Math.round(e.y));
  }
  // Golda stemmt den Hebel
  if (golda.hebel > 0) {
    const r = RICHTUNG[golda.richtung], b = FERTIG.iconHebel;
    const wipp = golda.hebel > 10 ? 0 : -2;
    ctx.drawImage(b, golda.x + r.x * 9, golda.y + 2 + r.y * 9 + wipp);
  }
}

function zeichneDeko() {
  const b = aktuellerBildschirm();
  for (const d of b.deko || []) {
    if (d.wenn && !spielstand.flags[d.wenn]) continue;
    if (d.nichtWenn && spielstand.flags[d.nichtWenn]) continue;
    ctx.drawImage(FERTIG[d.bild], d.x, d.y);
  }
}

// ---------- Gadgets auf B ----------
function benutzeWaldGadget(was, vorne, r) {
  if (was === "hebel") {
    if (golda.hebel > 0) return true;
    golda.hebel = 22;
    golda.hebelZiel = vorne;
    return true;
  }
  if (was === "poempel" && vorne.zeichen === "Ö" && !spielstand.flags.bootLeer) {
    bootAuspumpen();
    return true;
  }
  if (was === "pfeife") {
    puffAn(golda.x + r.x * 10, golda.y - 6);
    if (ort.gebiet === "insel" && ort.bx === 1 && ort.by === 2 && !spielstand.flags.wachenWeg) wachenFeierabend();
    return true;
  }
  if (was === "karte") { oeffneWeltkarte(); return true; }
  if (was === "glas") { benutzeGlas(); return true; }
  if (was === "bandana") { zeigeText(TEXTE.bandanaFuerDana); return true; }
  return false;
}

function wachenFeierabend() {
  starteSzene([
    { art: "text", texte: TEXTE.pfeife.wachen },
    { art: "tu", was: () => {
      spielstand.flags.wachenWeg = true;
      karte = baueKarte(ort.gebiet, ort.bx, ort.by);
      puffAn(9 * KACHEL, 2 * KACHEL); puffAn(9 * KACHEL, 3 * KACHEL);
    } },
    { art: "warte", zeit: 30 },
    { art: "text", texte: TEXTE.pfeife.danach },
  ]);
}

function bootAuspumpen() {
  const fischer = figuren.find((f) => f.id === "fischer");
  starteSzene([
    { art: "beben", zeit: 20 },
    { art: "tu", was: () => {
      spielstand.flags.bootLeer = true;
      for (let i = 0; i < 3; i++) puffAn(96 + i * 10, 92);
      if (fischer) fischer.bild = "fischer_freut";
    } },
    { art: "text", texte: TEXTE.fischer.geschafft },
    { art: "tu", was: () => { gibGadget("karte"); speichern(); } },
    { art: "text", texte: TEXTE.funde.karte },
  ]);
}

// ---------- Ansprechen ----------
function sprichWald(id) {
  const f = spielstand.flags;
  // Prof. Erle führt durch die Hauptquest: Rauchprobe -> Hebel -> konkrete nächste Schritte
  if (id === "erle" && f.dungeon1) {
    if (!hatGadget("hebel") && !hatGadget("glas")) {
      zeigeText(TEXTE.erle.glas, () => { gibGadget("glas"); speichern(); zeigeText(TEXTE.funde.glas); });
    } else if (!hatGadget("hebel") && !f.probe) {
      zeigeText(TEXTE.erle.wartetAufProbe);
    } else if (!hatGadget("hebel")) {
      f.probeAbgegeben = true;
      zeigeText(TEXTE.erle.probe, () => { gibGadget("hebel"); speichern(); zeigeText(TEXTE.funde.hebel); });
    } else zeigeText(erleNaechsterSchritt());
    return true;
  }
  if (id === "felsen" || id === "baumstamm") {
    zeigeText(hatGadget("hebel") ? TEXTE[id].concat(TEXTE.hebelTipp) : TEXTE[id].concat(TEXTE.felsenTipp));
    return true;
  }
  if (id === "wache" && hatGadget("pfeife") && !f.wachenWeg) {
    zeigeText(TEXTE.wache.concat(TEXTE.wacheTipp));
    return true;
  }
  if (id === "fischer") {
    if (f.bootLeer) zeigeText(TEXTE.fischer.danach);
    else zeigeText(hatGadget("poempel") ? TEXTE.fischer.voll.concat(TEXTE.fischer.tipp) : TEXTE.fischer.voll);
    return true;
  }
  if (id === "stand") {
    if (f.bandana) zeigeText(TEXTE.stand.danach);
    else if (golda.taler >= 20) {
      golda.taler -= 20;
      f.bandana = true;
      if (!spielstand.gadgets.includes("bandana")) spielstand.gadgets.push("bandana");
      speichern();
      zeigeText(TEXTE.stand.gekauft);
    } else zeigeText(TEXTE.stand.angebot);
    return true;
  }
  return false;
}

// Was Prof. Erle als Nächstes rät – immer konkret
function erleNaechsterSchritt() {
  const f = spielstand.flags;
  if (!hatGadget("pfeife")) return TEXTE.erle.schritt.stamm;
  if (!f.wachenWeg) return TEXTE.erle.schritt.pfeife;
  if (!f.bandana) return TEXTE.erle.schritt.bandana;
  return TEXTE.erle.schritt.dana;
}

// Einmachglas: Sporen aus einer Sporenwolke einfangen
function benutzeGlas() {
  const f = spielstand.flags;
  if (f.probe) { zeigeText(TEXTE.glas.voll); return; }
  const r = RICHTUNG[golda.richtung];
  const l = lacheBei(golda.x + 8, golda.y + 12) || lacheBei(golda.x + 8 + r.x * 12, golda.y + 12 + r.y * 12);
  if (l && l.art === "sporen") {
    f.probe = true;
    lachen.splice(lachen.indexOf(l), 1);
    puffAn(golda.x + r.x * 10, golda.y + r.y * 10);
    speichern();
    zeigeText(TEXTE.glas.gefangen);
  } else zeigeText(TEXTE.glas.leer);
}

function pfeifeGefunden() {
  gibGadget("pfeife");
  speichern();
  zeigeText(TEXTE.funde.pfeife);
}

// ---------- Weltkarte ----------
// Wald liegt oben, die Insel darunter
const KARTEN_TEILE = [{ gebiet: "wald", oy: 0 }, { gebiet: "insel", oy: 3 }];

function merkeBesuch() {
  if (!spielstand) return;
  spielstand.besucht = spielstand.besucht || {};
  spielstand.besucht[ort.gebiet + ":" + ort.bx + ":" + ort.by] = 1;
}

function oeffneWeltkarte() { modus = "karte"; }

function aktualisiereWeltkarte() {
  if (knopfA || knopfB || tasteEnter || tasteStart) modus = "spiel";
}

function zeichneWeltkarte() {
  const Z = 2, BW = SPALTEN * Z, BH = ZEILEN * Z;           // 20 x 16 Pixel pro Bildschirm
  const ox = Math.round((BREITE - 4 * BW) / 2), oy = 12;
  ctx.fillStyle = FARBEN[3]; ctx.fillRect(ox - 6, oy - 10, 4 * BW + 12, 6 * BH + 16);
  ctx.fillStyle = FARBEN[0]; ctx.fillRect(ox - 4, oy - 8, 4 * BW + 8, 6 * BH + 12);
  zeichneText("KARTE", ox + 4 * BW / 2 - 12, oy - 7, 3);
  // In Häusern und Dungeons zeigt die Karte, wo der Eingang liegt
  let hier = ort;
  const EINGANG = { labor: [2, 1], bazar: [2, 2] };
  if (!KARTEN_TEILE.some((t) => t.gebiet === ort.gebiet)) {
    const e = EINGANG[ort.gebiet] || [1, 1];
    hier = { gebiet: "insel", bx: e[0], by: e[1] };
  }
  const farbe = { "_": 1, "(": 0, ".": 1, f: 1, p: 0, S: 0, b: 0, "^": 0, q: 1, "*": 1, W: 2, M: 2, "Ö": 2, "#": 0 };
  for (const t of KARTEN_TEILE) {
    const g = GEBIETE[t.gebiet];
    g.raster.forEach((zeile, by) => zeile.forEach((b, bx) => {
      if (!b) return;
      const x0 = ox + bx * BW, y0 = oy + 2 + (t.oy + by) * BH;
      const besucht = spielstand.besucht && spielstand.besucht[t.gebiet + ":" + bx + ":" + by];
      if (!besucht) { ctx.fillStyle = FARBEN[2]; ctx.fillRect(x0, y0, BW - 1, BH - 1); return; }
      b.karte.forEach((reihe, z) => reihe.split("").forEach((c, s) => {
        ctx.fillStyle = FARBEN[farbe[c] !== undefined ? farbe[c] : 3];
        ctx.fillRect(x0 + s * Z, y0 + z * Z, Z, Z);
      }));
      if (t.gebiet === hier.gebiet && bx === hier.bx && by === hier.by && Math.floor(bildZaehler / 15) % 2 === 0) {
        ctx.strokeStyle = FARBEN[3]; ctx.lineWidth = 2;
        ctx.strokeRect(x0 + 1, y0 + 1, BW - 3, BH - 3);
      }
    }));
  }
}
