// =====================================================
//  HAFEN, BANDREAS BAZAR, SZENEN-HINTERGRÜNDE, SPINNE
// =====================================================

for (const k in BILDER_HAFEN) { BILDER[k] = BILDER_HAFEN[k]; FERTIG[k] = baueBild(BILDER_HAFEN[k]); }

// ---------- Unsichtbare Kacheln für Bildschirme mit gemaltem Hintergrund ----------
Object.assign(KACHELN, {
  "_": { bild: "leer", fest: false },                         // begehbar
  "=": { bild: "leer", fest: true },                          // fest
  "(": { bild: "leer", fest: false, tuer: true },             // Tür
  "¤": { bild: "leer", fest: true, sprich: "standZu" },       // Marktstand im Hafen
  // Bazar: Tische mit Waren und Regale
  "1": { bild: "tisch", fest: true, untergrund: "boden", sprich: "ware1" },
  "2": { bild: "tisch", fest: true, untergrund: "boden", sprich: "ware2" },
  "3": { bild: "tisch", fest: true, untergrund: "boden", sprich: "ware3" },
  "4": { bild: "regal", fest: true, untergrund: "boden", sprich: "regal1" },
  "5": { bild: "regal", fest: true, untergrund: "boden", sprich: "regal2" },
  "6": { bild: "regal", fest: true, untergrund: "boden", sprich: "regal3" },
});

// Hintergrundbild zeichnen statt Kacheln ("bg_hafen:160" = ab x 160 im Bild)
function zeichneHintergrund(k, ox, oy) {
  const [name, sx] = k.hintergrund.split(":");
  ctx.drawImage(FERTIG[name], Number(sx || 0), 0, BREITE, ZEILEN * KACHEL, ox, oy, BREITE, ZEILEN * KACHEL);
}

// Neue Icons ersetzen die selbst gezeichneten
Object.assign(GADGET_INFO, {
  karte: { bild: "iconKarte", name: "KARTE" },
  hebel: { bild: "iconHebel", name: "HEBEL" },
});

// ---------- Bandreas Bazar ----------
const WAREN = {
  ware1: { name: "BANANEN", bild: "iconBanane", preis: 5, s: 2, z: 5 },
  ware2: { name: "BANDANA", bild: "iconBandana", preis: 10, s: 4, z: 5, einmal: "bandana" },
  ware3: { name: "BANDAGEN", bild: "iconBandage", preis: 15, s: 6, z: 5 },
};
const REGAL = {
  regal1: { bild: "iconNudeln", s: 1, z: 1, text: "BANDREA: Bandnudeln? Ganz ehrlich, die brauchst du noch nicht. Komm später wieder!" },
  regal2: { bild: "iconBandoneon", s: 2, z: 1, text: "BANDREA: Das Bandoneon? Ganz ehrlich, das brauchst du noch nicht. Komm später wieder!" },
  regal3: { bild: "iconBanderole", s: 7, z: 1, text: "BANDREA: Banderolen? Ganz ehrlich, die brauchst du noch nicht. Komm später wieder!" },
};

function wareDa(id) {
  const w = WAREN[id];
  return !(w.einmal && spielstand.flags[w.einmal]) && golda.traegt !== id;
}

function zeichneLaden() {
  if (ort.gebiet !== "bazar") return;
  for (const id in WAREN) {
    if (!wareDa(id)) continue;
    const w = WAREN[id], b = FERTIG[w.bild];
    ctx.drawImage(b, w.s * KACHEL + Math.round((16 - b.width) / 2), w.z * KACHEL - 4);
    if (id === "ware2" && Math.floor(bildZaehler / 20) % 3 === 0) ctx.drawImage(FERTIG.stern, w.s * KACHEL + 10, w.z * KACHEL - 8);
  }
  for (const id in REGAL) {
    const r = REGAL[id], b = FERTIG[r.bild];
    ctx.drawImage(b, r.s * KACHEL + Math.round((16 - b.width) / 2), r.z * KACHEL + 2);
  }
}

// Golda trägt eine Ware über dem Kopf
function zeichneGetragenes() {
  if (!golda.traegt) return;
  const b = FERTIG[WAREN[golda.traegt].bild];
  ctx.drawImage(b, Math.round(golda.x + (16 - b.width) / 2), Math.round(golda.y - 6 - b.height));
}

// Bandrea dreht sich ab und zu zum Regal um
function aktualisiereLaden() {
  if (ort.gebiet !== "bazar") { golda.traegt = null; return; }
  const b = figuren.find((f) => f.id === "bandrea");
  if (bandreaPose.zeit > 0) bandreaPose.zeit--;
  if (b) b.bild = bandreaPose.zeit > 0 ? bandreaPose.bild : bandreaSchaut() ? "bandrea_vorne" : "bandrea_hinten";
}
// Bandrea zeigt kurz eine Pose (freut sich, zeigt aufs Bandana, schimpft)
let bandreaPose = { bild: "bandrea_vorne", zeit: 0 };
function bandreaZeigt(bild) {
  bandreaPose = { bild, zeit: 90 };
  const b = figuren.find((f) => f.id === "bandrea");
  if (b) b.bild = bild;
}
function bandreaSchaut() { return bildZaehler % 480 < 330; }

function wareKaufen(id) {
  const w = WAREN[id], f = spielstand.flags;
  golda.traegt = null;
  golda.taler -= w.preis;
  bandreaZeigt("bandrea_freut");
  wareWirkt(id);
  speichern();
  zeigeText(["BANDREA: Das macht " + w.preis + " Taler. Danke schön!"].concat(TEXTE.waren[id]));
}

function wareWirkt(id) {
  if (id === "ware1") golda.herzen = Math.min(golda.maxHerzen, golda.herzen + 2);
  if (id === "ware3") golda.herzen = golda.maxHerzen;
  if (id === "ware2") {
    spielstand.flags.bandana = true;
    if (!spielstand.gadgets.includes("bandana")) spielstand.gadgets.push("bandana");
  }
}

// Mit Ware zur Tür: Bandrea passt auf ... meistens
function ladenTuerSperre() {
  if (ort.gebiet !== "bazar" || !golda.traegt) return false;
  if (bandreaSchaut()) {
    golda.y -= 10;
    bandreaZeigt("bandrea_boese");
    zeigeText(TEXTE.bandrea.halt);
    return true;
  }
  const id = golda.traegt;
  golda.traegt = null;
  wareWirkt(id);
  spielstand.flags.bandit = true;
  speichern();
  zeigeText(TEXTE.bandrea.geklaut);
  return true;
}

function sprichHafen(id) {
  const f = spielstand.flags;
  if (WAREN[id]) {
    const w = WAREN[id];
    if (golda.traegt === id) { golda.traegt = null; return true; }          // zurücklegen
    if (golda.traegt) { zeigeText(TEXTE.bandrea.vollHand); return true; }
    if (!wareDa(id)) { zeigeText(TEXTE.bandrea.ausverkauft); return true; }
    golda.traegt = id;
    zeigeText([w.name + " - " + w.preis + " TALER", "Bring es zur Kasse!"]);
    return true;
  }
  if (REGAL[id]) { zeigeText([REGAL[id].text]); return true; }
  if (id === "bandrea") {
    if (golda.traegt) {
      const w = WAREN[golda.traegt];
      if (golda.taler >= w.preis) wareKaufen(golda.traegt);
      else zeigeText(TEXTE.bandrea.zuWenig);
    } else if (f.bandit) { bandreaZeigt("bandrea_boese"); zeigeText(TEXTE.bandrea.bandit); }
    else if (!f.bazar) { f.bazar = true; bandreaZeigt("bandrea_zeigt"); zeigeText(TEXTE.bandrea.erstes); }
    else { bandreaZeigt("bandrea_winkt"); zeigeText(TEXTE.bandrea.danach); }
    return true;
  }
  if (id === "standZu") { zeigeText(TEXTE.standZu); return true; }
  if (id === "fischer" && f.bandit && f.bootLeer) { zeigeText(TEXTE.fischer.bandit); return true; }
  return false;
}

// ---------- Spinne: seilt sich ab, wenn Golda darunter steht ----------
GEGNER_ARTEN.spinne = { leben: 2, schaden: 1 };
WALD_GEGNER.push("spinne");

const _waldStartAlt = waldGegnerStart;
waldGegnerStart = function (g) {
  if (g.typ === "spinne") { g.ankerY = g.y; g.zustand = "lauern"; g.uhr = 30; return; }
  _waldStartAlt(g);
};
const _waldBewegeAlt = bewegeWaldGegner;
bewegeWaldGegner = function (g, gx, gy, ex, ey) {
  if (g.typ !== "spinne") return _waldBewegeAlt(g, gx, gy, ex, ey);
  if (g.zustand === "lauern") {
    if (g.uhr <= 0 && Math.abs(gx - ex) < 14 && gy > ey) g.zustand = "runter";
  } else if (g.zustand === "runter") {
    g.y += 1.6;
    if (g.y >= Math.min(golda.y, g.ankerY + 64) || istFest(g.x + 8, g.y + 14)) { g.zustand = "unten"; g.uhr = 70; }
  } else if (g.zustand === "unten") {
    if (g.uhr <= 0) g.zustand = "hoch";
  } else if (g.zustand === "hoch") {
    g.y -= 0.8;
    if (g.y <= g.ankerY) { g.y = g.ankerY; g.zustand = "lauern"; g.uhr = 60; }
  }
};
const _waldBildAlt = waldGegnerBild;
waldGegnerBild = function (g, lauf) {
  if (g.typ !== "spinne") return _waldBildAlt(g, lauf);
  return { bild: g.schutz > 0 ? "spinne_treffer" : "spinne_unten", spiegeln: false, dy: g.zustand === "lauern" ? lauf : 0 };
};

function zeichneSpinnenfaeden() {
  ctx.fillStyle = FARBEN[3];
  for (const g of gegner) {
    if (g.typ !== "spinne" || g.leben <= 0) continue;
    const oben = Math.max(0, Math.round(g.ankerY) - 12);
    ctx.fillRect(Math.round(g.x) + 8, oben, 1, Math.max(0, Math.round(g.y) - oben + 4));
  }
}

const _zeichneDekoAlt = zeichneDeko;
zeichneDeko = function () {
  _zeichneDekoAlt();
  zeichneLaden();
};
const _zeichneWaldAlt = zeichneWald;
zeichneWald = function () {
  zeichneSpinnenfaeden();
  _zeichneWaldAlt();
  zeichneGetragenes();
};
const _aktualisiereWaldAlt = aktualisiereWald;
aktualisiereWald = function () {
  _aktualisiereWaldAlt();
  aktualisiereLaden();
};
const _sprichWaldAlt = sprichWald;
sprichWald = function (id) {
  if (sprichHafen(id)) return true;
  return _sprichWaldAlt(id);
};
