// =====================================================
//  DUNGEON 1 & GEGENSTÄNDE
//  Inventar, Öl, Pömpel, Schleuse, Schlüssel, Schieben,
//  neue Gegner und die beiden Bosse.
//  (wird nach game.js geladen)
// =====================================================

// ---------- Kleine Bilder (8 x 8) ----------
Object.assign(BILDER, {
  iconOel: [
    "...33...",
    "...33...",
    "..3003..",
    ".322223.",
    ".321123.",
    ".321123.",
    ".322223.",
    "..3333..",
  ],
  iconPoempel: [
    "...33...",
    "...23...",
    "...23...",
    "...23...",
    "..3333..",
    ".322223.",
    "32222223",
    "33333333",
  ],
  iconSchluessel: [
    ".333....",
    "3..3....",
    "3..3....",
    ".3333333",
    "....3.3.",
    "....3.3.",
    "........",
    "........",
  ],
  iconSalz: [
    "...3....",
    "..303...",
    ".30003..",
    "3000003.",
    ".30013..",
    "..313...",
    "...3....",
    "........",
  ],
  stern: [
    "...3....",
    "...3....",
    "3333333.",
    ".33333..",
    "..333...",
    ".33.33..",
    ".3...3..",
    "........",
  ],
  klopapier: [
    "..3333..",
    ".300003.",
    "30033003",
    "30300303",
    "30033003",
    ".300003.",
    "..3333..",
    "........",
  ],
});

// ---------- Kacheln (16 x 16, per Programm gemalt) ----------
const mauerPunkt = (x, y) => {
  if (y % 8 === 0) return "3";
  if (x % 8 === (Math.floor(y / 8) % 2) * 4) return "3";
  return y % 8 === 1 ? "1" : "2";
};
const dbodenPunkt = (x, y) => (x % 8 === 0 || y % 8 === 0 ? "2" : (x % 8 === 1 && y % 8 === 1) ? "0" : "1");

Object.assign(BILDER, {
  leiter: muster((x, y) => {
    if (x === 3 || x === 12) return "3";
    if (x === 4 || x === 11) return "2";
    if (x > 4 && x < 11 && y % 4 === 1) return "0";
    if (x > 4 && x < 11 && y % 4 === 2) return "3";
    return mauerPunkt(x, y);
  }),
  gullyOffen: muster((x, y) => {
    const d = Math.hypot(x - 7.5, y - 7.5);
    if (d < 5.5) return "3";
    if (d < 7.3) return "2";
    return y % 4 === 3 ? "2" : "1";
  }),
  rad: muster((x, y) => {
    const d = Math.hypot(x - 7.5, y - 7.5);
    if (d < 1.6) return "3";
    if (d > 5.2 && d < 7.2) return d > 6.4 ? "3" : "2";
    if (d <= 5.2 && (Math.abs(x - 7.5) < 0.8 || Math.abs(y - 7.5) < 0.8)) return "3";
    return dbodenPunkt(x, y);
  }),
  haken: [
    ".......33.......",
    ".......33.......",
    ".......33.......",
    ".......33.......",
    "......3333......",
    "......3..3......",
    "......3.........",
    "......3..333....",
    ".......33003....",
    "........30003...",
    "........300033..",
    ".........3333...",
    "..........33....",
    "..........333...",
    "..........33....",
    "................",
  ],
  schlosstuer: muster((x, y) => {
    if (x < 2 || x > 13 || y < 2) return mauerPunkt(x, y);
    if (x === 2 || x === 13 || y === 2) return "3";
    if (x >= 6 && x <= 9 && y >= 7 && y <= 10) return (x === 7 || x === 8) && y < 10 ? "0" : y === 10 && (x === 7 || x === 8) ? "0" : "3";
    return x % 4 === 0 ? "3" : "2";
  }),
  rohr: muster((x, y) => {
    const d = Math.hypot(x - 7.5, y - 9);
    if (d < 3.5) return "3";
    if (d < 6) return d < 4.5 ? "1" : "2";
    if (y >= 9 && x >= 5 && x <= 10) return "2";
    return mauerPunkt(x, y);
  }),
  salzboden: muster((x, y) => (zufall(x, y, 17) === 0 ? "1" : zufall(x, y, 31) === 0 ? "2" : "0")),
  salzblock: muster((x, y) => {
    if (x === 0 || y === 0 || x === 15 || y === 15) return "3";
    if (x + y < 9) return "0";
    if (x > 11 || y > 11) return "2";
    return "1";
  }),
  salzdeko: [
    "................",
    "......3.........",
    ".....303....3...",
    ".....303...303..",
    "....30003..303..",
    "....30013.30003.",
    "..3.30013.30013.",
    ".3033001330013..",
    ".30030011300113.",
    "3000301113001113",
    "3001300113001113",
    "3001300113011123",
    "3011330112311223",
    "3111233111311223",
    "3333333333333333",
    "................",
  ],
  oelLache: muster((x, y) => {
    const d = Math.hypot((x - 7.5) * 0.9, (y - 8) * 1.3) + Math.sin(x * 1.7 + y) * 0.7;
    if (d < 4.5) return (x + y) % 5 === 0 ? "1" : "3";
    if (d < 6.2) return "2";
    return ".";
  }),
  schleim: muster((x, y) => {
    const d = Math.hypot((x - 7.5) * 1.1, (y - 8) * 1.4) + Math.sin(x * 2.1 + y * 0.7);
    if (d < 4.8) return (x * 3 + y) % 7 === 0 ? "0" : "1";
    if (d < 6) return "2";
    return ".";
  }),
});

// Gegner- und Boss-Bilder dazunehmen
for (const k in BILDER_GEGNER) BILDER[k] = BILDER_GEGNER[k];
for (const k in BILDER_ALLIGATOR) BILDER["alli_" + k] = BILDER_ALLIGATOR[k];
for (const k in BILDER_RATTENKOENIG) BILDER["koenig_" + k] = BILDER_RATTENKOENIG[k];
for (const k in BILDER_VORLAGEN) BILDER[k] = BILDER_VORLAGEN[k];
for (const k in BILDER_KOENIG_FREI) BILDER[k] = BILDER_KOENIG_FREI[k];
for (const k in BILDER_DANA) BILDER[k] = BILDER_DANA[k];
BILDER.gitter = muster((x, y) => (y === 0 || y === 15 || y === 7 ? "3" : x % 4 === 1 ? "3" : x % 4 === 2 ? "2" : "."));   // Julinas Vorlagen ersetzen meine Zeichnungen
for (const name in BILDER) if (!FERTIG[name]) FERTIG[name] = baueBild(BILDER[name]);

Object.assign(KACHELN, {
  "Q": { bild: "gullyOffen", fest: false, tuer: true },                      // offener Gully
  "l": { bild: "leiter", fest: false, tuer: true },                      // Leiter nach oben
  "~": { bild: "wasser", fest: true },                                       // Kanalwasser
  "Z": { bild: "rad_klemmt", fest: true, sprich: "rad", untergrund: "dboden" },  // Schleusenrad (eingerostet)
  "z": { bild: "rad_dreht", fest: true, sprich: "rad", untergrund: "dboden" },   // Schleusenrad (geht wieder)
  "m": { bild: "stalagmit", fest: true, untergrund: "salzboden" },
  "!": { bild: "absperrung", fest: true, untergrund: "dboden", sprich: "absperrung" },   // Wahlkampf der Ratten
  "%": { bild: "wahlschild", fest: true, untergrund: "dboden", sprich: "wahlkampf" },
  "&": { bild: "absperrung", fest: true, untergrund: "salzboden", sprich: "absperrung" },
  "$": { bild: "wahlschild", fest: true, untergrund: "salzboden", sprich: "wahlkampf" },
  "g": { bild: "gitter", fest: true, untergrund: "salzboden" },              // Gittertor beim Bosskampf
  "o": { bild: "rohrstueck", fest: true, untergrund: "salzboden" },          // Rohrstück: Deckung vor Klopapier
  "U": { bild: "gullyOffen", fest: false, tuer: true },                      // Rutschrohr nach draußen
  "j": { bild: "haken", fest: true, untergrund: "wasser1" },                 // Schlüssel am Haken
  "T": { bild: "schlosstuer", fest: true, sprich: "tuerZu" },                // verschlossene Tür
  "P": { bild: "pizzawand", fest: true, sprich: "rohr", schlagbar: "oelRohr" },   // Rohr der Pizzeria
  "u": { bild: "salzboden", fest: false },
  "v": { bild: "salzboden", fest: true },                                    // unsichtbare Grenze
  "Y": { bild: "salzblock", fest: true, schiebbar: true },
  "n": { bild: "salzdeko", fest: true, untergrund: "salzboden" },
});

// =====================================================
//  WELCHES BILD BEKOMMT EINE KACHEL?
//  Kanalisation und Salzhöhle haben eigene Mauern und Böden.
// =====================================================
const GEBIETS_BILDER = {
  kanal: {},   // Mauern und Böden: die klareren alten Kacheln
  hoehle: { u: "salzboden", d: "salzboden", a: "salzeingang" },
};

function bildFuerKachel(kachel, k, s, z, wasserBild) {
  const zeichen = k[z][s];
  const g = ort.gebiet;
  if (g === "kanal" && zeichen === "~") return Math.floor(bildZaehler / 40) % 2 === 0 ? "kwasser1" : "kwasser2";
  if (g === "hoehle" && zeichen === "x") return salzwandFuer(k, s, z);
  const skin = GEBIETS_BILDER[g];
  if (skin && skin[zeichen]) return skin[zeichen];
  return kachel.bild === "wasser" ? wasserBild : kachel.bild;
}

// Höhlenwand: je nachdem, wo der freie Boden liegt, ein anderes Wandstück
function salzwandFuer(k, s, z) {
  const frei = (ss, zz) => {
    if (zz < 0 || zz >= ZEILEN || ss < 0 || ss >= SPALTEN) return false;
    const kk = KACHELN[k[zz][ss]];
    return kk && !kk.fest;
  };
  if (frei(s, z + 1)) return "salzwand_s";
  if (frei(s, z - 1)) return "salzwand_n";
  if (frei(s + 1, z)) return "salzwand_o";
  if (frei(s - 1, z)) return "salzwand_w";
  return "salzfels";
}

// =====================================================
//  KARTEN-ÄNDERUNGEN, DIE VON FLAGS ABHÄNGEN
//  (z. B. Wasser weg nach der Schleuse, Gully offen)
// =====================================================
function wendeAenderungenAn(k, gebiet, bx, by) {
  const b = bildschirm(gebiet, bx, by);
  for (const a of b.aenderungen || []) {
    if (!spielstand.flags[a.wenn]) continue;
    for (const [s, z, zeichen] of a.setze) k[z][s] = zeichen;
  }
}

// Gegenstände, die liegen bleiben, bis man sie aufhebt (Schlüssel, Öl, Salz ...)
let gegenstaende = [];
let lachen = [];      // Öl- und Schleimlachen auf dem Boden
let geschosse = [];   // z. B. Klopapierrollen des Rattenkönigs

function ladeGegenstaende() {
  const b = aktuellerBildschirm();
  gegenstaende = (b.gegenstaende || [])
    .filter((g) => (!g.wenn || spielstand.flags[g.wenn]) && (!g.flag || !spielstand.flags[g.flag]))
    .map((g) => ({ ...g, x: g.s * KACHEL + 4, y: g.z * KACHEL + 4 }));
}

const GEGENSTAND_BILD = { schluessel: "iconSchluessel", oel: "iconOel", salz: "iconSalz", herz: "herz" };

function aktualisiereGegenstaende() {
  const k = koerper(golda);
  for (const g of gegenstaende) {
    if (g.weg || !ueberlappen(k, { x: g.x, y: g.y, w: 8, h: 8 })) continue;
    g.weg = true;
    if (g.flag) spielstand.flags[g.flag] = true;
    if (g.art === "herz") { golda.herzen = Math.min(golda.maxHerzen, golda.herzen + 2); continue; }
    if (g.art === "schluessel") {
      spielstand.schluessel = (spielstand.schluessel || 0) + 1;
      speichern();
      zeigeText(TEXTE.funde.schluessel);
    }
    if (g.art === "oel") {
      gibGadget("oel");
      speichern();
      zeigeText(TEXTE.funde.oel);
    }
    if (g.art === "salz") salzGefunden();
    if (g.art === "pfeife") pfeifeGefunden();
  }
  gegenstaende = gegenstaende.filter((g) => !g.weg);
}

function gibGadget(name) {
  if (!spielstand.gadgets.includes(name)) spielstand.gadgets.push(name);
  spielstand.auswahlB = name;
}

// =====================================================
//  B-KNOPF: das ausgewählte Gadget benutzen
// =====================================================
function vorneKachel() {
  const r = RICHTUNG[golda.richtung];
  const px = golda.x + 8 + r.x * 12, py = golda.y + 11 + r.y * 12;
  const s = Math.floor(px / KACHEL), z = Math.floor(py / KACHEL);
  return { s, z, zeichen: kachelZeichen(s, z) };
}

function benutzeB() {
  const was = spielstand.auswahlB;
  if (!was || !hatGadget(was)) return;
  const r = RICHTUNG[golda.richtung];
  const vorne = vorneKachel();
  if (benutzeWaldGadget(was, vorne, r)) return;

  if (was === "bomben") {
    if (golda.bomben > 0 && bomben.length === 0) {
      bomben.push({ x: golda.x + r.x * 12, y: golda.y + r.y * 12, zuender: 90 });
      golda.bomben--;
    }
  } else if (was === "oel") {
    if (vorne.zeichen === "Z") {
      if (!spielstand.flags.radGeoelt) {
        spielstand.flags.radGeoelt = true;
        speichern();
        zeigeText(TEXTE.rad.geoelt);
      }
      return;
    }
    // Öllache vor Golda auf den Boden gießen (höchstens 2)
    const k = KACHELN[vorne.zeichen];
    if (!k || k.fest) return;
    lachen = lachen.filter((l) => l.art !== "oel" || !(l.s === vorne.s && l.z === vorne.z));
    const oel = lachen.filter((l) => l.art === "oel");
    if (oel.length >= 2) lachen.splice(lachen.indexOf(oel[0]), 1);
    lachen.push({ art: "oel", s: vorne.s, z: vorne.z, zeit: 900 });
  } else if (was === "poempel") {
    if (vorne.zeichen === "O") {
      setzeKachel(vorne.s, vorne.z, "Q");
      spielstand.flags.gullyOffen = true;
      puffAn(vorne.s * KACHEL, vorne.z * KACHEL);
      speichern();
      zeigeText(TEXTE.gullyAuf);
      return;
    }
    // Rattenkönig vom Thron saugen
    const koenig = gegner.find((g) => g.typ === "rattenkoenig");
    const px = golda.x + 8 + r.x * 14, py = golda.y + 8 + r.y * 14;
    if (koenig && koenig.zustand === "thron" && Math.hypot(px - (koenig.x + 8), py - (koenig.y + 4)) < 44) {
      koenigRunter(koenig);
      zeigeText(TEXTE.koenig.plopp);
      return;
    }
    puffAn(golda.x + r.x * 12, golda.y + r.y * 12);
  }
}

// =====================================================
//  ANSPRECHEN: Dinge im Dungeon und neue Gespräche
// =====================================================
function sprichDungeon(id) {
  if (sprichWald(id)) return true;
  const f = spielstand.flags;
  if (id === "erle") {
    if (!f.erle) {
      zeigeText(TEXTE.erle.erstes, () => {
        gibGadget("bomben");
        golda.bomben = Math.max(golda.bomben, 10);
        f.erle = true;
        speichern();
        zeigeText(TEXTE.erle.bomben);
      });
    } else if (!hatGadget("poempel")) zeigeText(TEXTE.erle.holePoempel);
    else if (!f.dungeon1) zeigeText(TEXTE.erle.danach);
    else zeigeText(TEXTE.erle.nachDungeon);
    return true;
  }
  if (id === "goldie") {
    if (f.erle && !hatGadget("poempel")) {
      zeigeText(TEXTE.goldie.poempel, () => {
        gibGadget("poempel");
        speichern();
        zeigeText(TEXTE.funde.poempel);
      });
    } else if (f.dungeon1) zeigeText(TEXTE.goldie.nachDungeon);
    else zeigeText(f.goldie ? TEXTE.goldie.danach : TEXTE.goldie.erstes);
    f.goldie = true;
    return true;
  }
  if (id === "dana") {
    const dana = figuren.find((x) => x.id === "dana");
    if (dana) dana.bild = "dana_freut";
    zeigeText(TEXTE.dana, () => { if (dana) dana.bild = "dana_sitzt"; });
    return true;
  }
  if (id === "gully") {
    zeigeText(hatGadget("poempel") ? TEXTE.gullyMitPoempel : TEXTE.gully);
    return true;
  }
  if (id === "rad") {
    if (f.schleuse) zeigeText(TEXTE.rad.offen);
    else if (!f.radGeoelt) zeigeText(TEXTE.rad.klemmt);
    else {
      starteSzene([
        { art: "beben", zeit: 50 },
        { art: "text", texte: TEXTE.rad.dreht },
        { art: "tu", was: () => {
          f.schleuse = true;
          karte = baueKarte(ort.gebiet, ort.bx, ort.by);
          ladeGegenstaende();
          for (const g of gegenstaende) puffAn(g.x - 4, g.y - 4);
        } },
        { art: "warte", zeit: 30 },
        { art: "text", texte: TEXTE.rad.schluessel },
      ]);
    }
    return true;
  }
  if (id === "tuerZu") {
    const v = vorneKachel();
    if ((spielstand.schluessel || 0) > 0) {
      spielstand.schluessel--;
      setzeKachel(v.s, v.z, bodenNachSprengen(ort.gebiet));
      spielstand.gesprengt.push(ortSchluessel(v.s, v.z));
      puffAn(v.s * KACHEL, v.z * KACHEL);
      speichern();
      zeigeText(TEXTE.tuer.auf);
    } else zeigeText(TEXTE.tuer.zu);
    return true;
  }
  return false;
}

// Mit dem Stock gegen besondere Kacheln schlagen (z. B. das Rohr der Pizzeria)
function schlagGegenKachel(s, z, k) {
  if (k.schlagbar === "oelRohr" && !spielstand.flags.oelRohr) {
    spielstand.flags.oelRohr = true;
    ladeGegenstaende();
    for (const g of gegenstaende) puffAn(g.x - 4, g.y - 4);
  }
}

// =====================================================
//  SALZKRISTALL GEFUNDEN – Dungeon 1 geschafft!
// =====================================================
function salzGefunden() {
  const f = spielstand.flags;
  if (!spielstand.zutaten.includes("salz")) spielstand.zutaten.push("salz");
  golda.maxHerzen += 2;
  golda.herzen = golda.maxHerzen;
  f.dungeon1 = true;
  f.salz = true;
  karte = baueKarte(ort.gebiet, ort.bx, ort.by);   // Rutschrohr erscheint
  puffAn(7 * KACHEL, 6 * KACHEL);
  speichern();
  zeigeText(TEXTE.funde.salz.concat(TEXTE.rutscheTipp));
}

// =====================================================
//  LACHEN (Öl, Schleim): Wer drauftritt, rutscht
// =====================================================
function lacheBei(px, py) {
  const s = Math.floor(px / KACHEL), z = Math.floor(py / KACHEL);
  return lachen.find((l) => l.s === s && l.z === z);
}

function aktualisiereLachen() {
  for (const l of lachen) l.zeit--;
  lachen = lachen.filter((l) => l.zeit > 0);
}

// Golda rutscht in ihre Laufrichtung weiter, solange sie auf der Lache ist
function goldaRutscht() {
  if (!golda.rutsch) return false;
  const nx = golda.x + golda.rutsch.x * 2, ny = golda.y + golda.rutsch.y * 2;
  const frei = goldaPasst(nx, ny);
  if (frei) { golda.x = nx; golda.y = ny; }
  golda.laeuft = true;
  golda.schritt++;
  if (!frei || !lacheBei(golda.x + 8, golda.y + 12)) golda.rutsch = null;
  return true;
}

function pruefeRutschen(dx, dy) {
  if (golda.rutsch || (dx === 0 && dy === 0)) return;
  if (lacheBei(golda.x + 8, golda.y + 12)) golda.rutsch = { x: Math.sign(dx), y: Math.sign(dy) };
}

// =====================================================
//  SCHIEBEN: Golda drückt eine Weile gegen einen Salzblock
// =====================================================
function pruefeSchieben(dx, dy) {
  if ((dx !== 0) === (dy !== 0)) { golda.schieben = 0; return; }   // nur gerade Richtung
  const r = { x: Math.sign(dx), y: Math.sign(dy) };
  const px = golda.x + 8 + r.x * 9, py = golda.y + 12 + r.y * 6;
  const s = Math.floor(px / KACHEL), z = Math.floor(py / KACHEL);
  const k = KACHELN[kachelZeichen(s, z)];
  if (!k || !k.schiebbar) { golda.schieben = 0; return; }
  golda.schieben = (golda.schieben || 0) + 1;
  if (golda.schieben < 24) return;
  golda.schieben = 0;
  const zs = s + r.x, zz = z + r.y;
  const ziel = KACHELN[kachelZeichen(zs, zz)];
  const besetzt = gegner.some((g) => ueberlappen(koerper(g), { x: zs * KACHEL, y: zz * KACHEL, w: 16, h: 16 }));
  if (!ziel || ziel.fest || ziel.tuer || besetzt) return;
  setzeKachel(zs, zz, kachelZeichen(s, z));
  setzeKachel(s, z, bodenNachSprengen(ort.gebiet) === "d" && ort.gebiet === "hoehle" ? "u" : bodenNachSprengen(ort.gebiet));
}

// =====================================================
//  INVENTAR-MENÜ (Enter / START)
// =====================================================
let menuePos = 0;
const GADGET_INFO = {
  bomben: { bild: "iconBombe", name: "BOMBEN" },
  poempel: { bild: "iconPoempel", name: "PÖMPEL" },
  oel: { bild: "iconOel", name: "OLIVENÖL" },
};

function oeffneMenue() {
  menuePos = Math.max(0, spielstand.gadgets.indexOf(spielstand.auswahlB));
  modus = "menue";
}

function aktualisiereMenue() {
  const n = spielstand.gadgets.length;
  if (n > 0) {
    if (angetippt.links) menuePos = (menuePos + n - 1) % n;
    if (angetippt.rechts) menuePos = (menuePos + 1) % n;
    if (knopfA || knopfB) spielstand.auswahlB = spielstand.gadgets[menuePos];
  }
  if (tasteEnter || tasteStart) modus = "spiel";
}

function zeichneMenue() {
  ctx.fillStyle = FARBEN[3];
  ctx.fillRect(8, 8, 144, 112);
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(10, 10, 140, 108);
  zeichneTextMitte("INVENTAR", 15, 3);

  const liste = spielstand.gadgets;
  if (liste.length === 0) zeichneTextMitte("NOCH LEER", 40, 2);
  liste.forEach((name, i) => {
    const x = 18 + i * 32, y = 30;
    ctx.fillStyle = FARBEN[i === menuePos ? 3 : 1];
    ctx.fillRect(x, y, 26, 26);
    ctx.fillStyle = FARBEN[0];
    ctx.fillRect(x + 1, y + 1, 24, 24);
    const ib = FERTIG[GADGET_INFO[name].bild], f = 16 / Math.max(ib.width, ib.height);
    ctx.drawImage(ib, x + 13 - Math.round(ib.width * f / 2), y + 13 - Math.round(ib.height * f / 2), Math.round(ib.width * f), Math.round(ib.height * f));
    if (spielstand.auswahlB === name) zeichneText("B", x + 20, y + 19, 3);
  });
  if (liste.length) zeichneTextMitte(GADGET_INFO[liste[menuePos]].name, 60, 2);

  // Die 8 Stoffe für den großen Trank
  zeichneTextMitte("STOFFE", 74, 3);
  for (let i = 0; i < 8; i++) {
    const x = 18 + i * 16, y = 86;
    ctx.fillStyle = FARBEN[1];
    ctx.fillRect(x, y, 12, 12);
    ctx.fillStyle = FARBEN[0];
    ctx.fillRect(x + 1, y + 1, 10, 10);
    if (spielstand.zutaten[i] === "salz") ctx.drawImage(FERTIG.iconSalz, x + 2, y + 2);
  }
  zeichneTextMitte("A: AUF B LEGEN", 104, 2);
}

// =====================================================
//  GEGNER
// =====================================================
const GEGNER_ARTEN = {
  matschling: { leben: 2, schaden: 1 },
  ratte: { leben: 1, schaden: 1 },
  salzratte: { leben: 1, schaden: 1 },
  kakerlake: { leben: 2, schaden: 1 },
  silberfisch: { leben: 1, schaden: 0 },
  schnecke: { leben: 2, schaden: 1 },
  alligator: { leben: 3, schaden: 2, boss: true },
  rattenkoenig: { leben: 3, schaden: 1, boss: true },
};

function erzeugeGegner([s, z, typ = "matschling"]) {
  const art = GEGNER_ARTEN[typ];
  if (art.boss && spielstand.flags[typ]) return null;   // schon besiegt
  const g = {
    typ, x: s * KACHEL, y: z * KACHEL,
    leben: art.leben,
    richtung: ["unten", "oben", "links", "rechts"][Math.floor(Math.random() * 4)],
    zustand: "laufen", uhr: 30 + Math.floor(Math.random() * 60),
    hupf: 0, warten: 30 + Math.floor(Math.random() * 60), dx: 0, dy: 0,
    schutz: 0, stoss: { x: 0, y: 0, zeit: 0 }, weg: 0,
  };
  // Nach dem Sturz des Rattenkönigs sind die Ratten friedliche Bürger der Republik
  if ((typ === "ratte" || typ === "salzratte") && spielstand.flags.rattenkoenig) g.friedlich = true;
  if (WALD_GEGNER.includes(typ)) waldGegnerStart(g);
  if (typ === "alligator") g.box = { ox: 1, oy: -8, w: 14, h: 24 };
  if (typ === "rattenkoenig") { g.box = { ox: -8, oy: -14, w: 32, h: 30 }; g.zustand = "thron"; g.uhr = 80; g.bruell = 400; g.leben = 3; }
  return g;
}

function gegnerVerwundbar(g) {
  if (WALD_GEGNER.includes(g.typ)) return waldVerwundbar(g);
  if (g.typ === "alligator") return g.zustand === "umgekippt";
  if (g.typ === "rattenkoenig") return g.zustand === "benommen" || g.zustand === "laeuft" || g.zustand === "zurueck";
  if (g.typ === "kakerlake") return g.zustand !== "fliegen";
  return true;
}

function gegnerGetroffen(g, schaden, richtX, richtY) {
  if (g.schutz > 0) return;
  if (g.friedlich) { g.schutz = 20; g.stoss = { x: richtX, y: richtY, zeit: 6 }; return; }   // nur ein kleiner Schubs
  if (!gegnerVerwundbar(g)) {
    g.schutz = 15;
    waldNichtVerwundbar(g, richtX, richtY);
    if (g.typ === "alligator" && schaden >= 2) { g.zustand = "umgekippt"; g.uhr = 200; }
    return;
  }
  g.leben -= schaden;
  g.schutz = 20;
  if (!GEGNER_ARTEN[g.typ].boss) g.stoss = { x: richtX * 2, y: richtY * 2, zeit: 8 };
  if (g.typ === "kakerlake" && g.leben > 0) { g.zustand = "fliegen"; g.uhr = 50; }
  if (g.typ === "rattenkoenig") {
    g.getroffen = 30;
    g.trefferRunde = (g.trefferRunde || 0) + 1;
    if (g.leben <= 0) { g.leben = 1; g.zustand = "besiegt"; g.uhr = 90; g.schutz = 0; }
  }
  // Alligator bleibt liegen: In einer Ohnmacht zählen mehrere Schläge
  if (g.typ === "alligator") g.schutz = 12;
}

// Bewegt einen Gegner; liefert false, wenn er irgendwo anstößt
function gegnerSchritt(g, dx, dy) {
  let ok = true;
  if (dx && passt(g.x + dx, g.y, GEGNER_FUSS)) g.x += dx; else if (dx) ok = false;
  if (dy && passt(g.x, g.y + dy, GEGNER_FUSS)) g.y += dy; else if (dy) ok = false;
  return ok;
}

function richtungZu(dx, dy) {
  if (Math.abs(dx) > Math.abs(dy)) return dx < 0 ? "links" : "rechts";
  return dy < 0 ? "oben" : "unten";
}

// Berührt irgendein Teil der Füße eine Lache?
function streiftLache(g, art) {
  const fx = g.x + 8, fy = g.y + 12;
  return lachen.some((l) => (!art || l.art === art) && Math.hypot(l.s * KACHEL + 8 - fx, l.z * KACHEL + 8 - fy) < 19);
}

function aufLache(g, art) {
  const l = lacheBei(g.x + 8, g.y + 12);
  return l && (!art || l.art === art);
}

function aktualisiereGegner() {
  const gx = golda.x + 8, gy = golda.y + 8;
  for (const g of gegner) {
    if (g.schutz > 0) g.schutz--;
    if (g.stoss.zeit > 0) {
      g.stoss.zeit--;
      gegnerSchritt(g, g.stoss.x, g.stoss.y);
      continue;
    }
    const ex = g.x + 8, ey = g.y + 8;
    const r = RICHTUNG[g.richtung];
    g.uhr--;

    // Auf Öl rutscht (fast) jeder aus – der Alligator schon, wenn er die Lache nur streift
    const aufOel = g.typ === "alligator" ? streiftLache(g, "oel") : aufLache(g, "oel");
    if (g.typ !== "rattenkoenig" && !["dreht", "umgekippt", "aufstehen", "fliegen"].includes(g.zustand) && aufOel) {
      if (g.typ === "alligator") { g.zustand = "umgekippt"; g.uhr = 200; }
      else { g.zustand = "dreht"; g.uhr = 70; }
    }

    if (g.friedlich) { g.zustand = "laufen"; bummeln(g, 0.5); continue; }   // bummelt nur herum, tut niemandem etwas

    if (g.zustand === "dreht") {
      // dreht sich hilflos im Kreis und rutscht weiter
      if (Math.floor(g.uhr / 5) % 4 === 0) g.richtung = ["unten", "rechts", "oben", "links"][Math.floor(g.uhr / 5) % 4];
      gegnerSchritt(g, r.x, r.y);
      if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 60; }
    } else if (g.typ === "matschling") {
      bewegeMatschling(g);
    } else if (g.typ === "ratte" || g.typ === "salzratte") {
      bewegeRatte(g, gx, gy, ex, ey);
    } else if (g.typ === "kakerlake") {
      if (g.zustand === "fliegen") {
        if (g.uhr % 15 === 0) g.richtung = ["unten", "rechts", "oben", "links"][Math.floor(Math.random() * 4)];
        gegnerSchritt(g, r.x * 1.5, r.y * 1.5);
        if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 40; }
      } else bummeln(g, 0.5);
    } else if (g.typ === "silberfisch") {
      const d = Math.hypot(gx - ex, gy - ey);
      if (d < 50) {
        g.richtung = richtungZu(ex - gx, ey - gy);
        const rr = RICHTUNG[g.richtung];
        if (!gegnerSchritt(g, rr.x * 2, rr.y * 2)) g.richtung = ["unten", "rechts", "oben", "links"][Math.floor(Math.random() * 4)];
        g.zustand = "renn";
      } else { g.zustand = "laufen"; bummeln(g, 1); }
    } else if (g.typ === "schnecke") {
      if (bildZaehler % 4 === 0) bummeln(g, 1, 240);
      // hinterlässt eine Schleimspur
      const s = Math.floor(ex / KACHEL), z = Math.floor((g.y + 12) / KACHEL);
      if (!lachen.some((l) => l.s === s && l.z === z)) lachen.push({ art: "schleim", s, z, zeit: 600 });
    } else if (WALD_GEGNER.includes(g.typ)) {
      bewegeWaldGegner(g, gx, gy, ex, ey);
    } else if (g.typ === "alligator") {
      bewegeAlligator(g, gx, gy, ex, ey);
    } else if (g.typ === "rattenkoenig") {
      bewegeKoenig(g);
    }

    // Berührt Golda?
    const schaden = GEGNER_ARTEN[g.typ].schaden;
    const harmlos = ["dreht", "umgekippt", "aufstehen", "benommen", "besiegt", "thron"].includes(g.zustand) || WALD_HARMLOS.includes(g.zustand);
    if (schaden > 0 && !harmlos && ueberlappen(koerper(g), koerper(golda))) goldaGetroffen(schaden, g.x, g.y);
  }

  // Besiegte Gegner verschwinden
  for (const g of gegner) {
    if (g.leben > 0) continue;
    puffAn(Math.round(g.x), Math.round(g.y));
    if (g.typ === "silberfisch") {
      for (let i = 0; i < 2; i++) sachen.push({ art: "taler", x: g.x + 2 + i * 6, y: g.y + 4, zeit: 480 });
    } else if (GEGNER_ARTEN[g.typ].boss) bossBesiegt(g);
    else vielleichtBeute(Math.round(g.x), Math.round(g.y), 0.6);
  }
  gegner = gegner.filter((g) => g.leben > 0);
}

// Gemütlich herumlaufen, ab und zu die Richtung wechseln
function bummeln(g, tempo, dauer = 90) {
  const r = RICHTUNG[g.richtung];
  if (g.uhr <= 0 || !gegnerSchritt(g, r.x * tempo, r.y * tempo)) {
    g.richtung = ["unten", "rechts", "oben", "links"][Math.floor(Math.random() * 4)];
    g.uhr = 40 + Math.floor(Math.random() * dauer);
  }
}

function bewegeMatschling(g) {
  if (g.hupf > 0) {
    g.hupf--;
    if (!gegnerSchritt(g, g.dx, g.dy)) { g.dx = 0; g.dy = 0; }
  } else if (--g.warten <= 0) {
    let rx, ry;
    if (Math.random() < 0.4) {
      rx = Math.sign(golda.x - g.x); ry = Math.sign(golda.y - g.y);
      if (Math.random() < 0.5) rx = 0; else ry = 0;
    } else {
      const r = Object.values(RICHTUNG)[Math.floor(Math.random() * 4)];
      rx = r.x; ry = r.y;
    }
    g.dx = rx * 0.75; g.dy = ry * 0.75;
    g.hupf = 20;
    g.warten = 30 + Math.floor(Math.random() * 50);
  }
}

// Ratte: bummelt, entdeckt Golda (!) und flitzt dann geradeaus auf sie zu
function bewegeRatte(g, gx, gy, ex, ey) {
  if (g.zustand === "alarm") {
    if (g.uhr <= 0) { g.zustand = "renn"; g.uhr = 90; }
    return;
  }
  if (g.zustand === "renn") {
    const r = RICHTUNG[g.richtung];
    if (!gegnerSchritt(g, r.x * 2, r.y * 2) || g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 60; }
    return;
  }
  bummeln(g, 0.5);
  const inReihe = Math.abs(gy - ey) < 8 || Math.abs(gx - ex) < 8;
  if (inReihe && Math.hypot(gx - ex, gy - ey) < 90 && g.uhr % 3 === 0) {
    g.richtung = richtungZu(gx - ex, gy - ey);
    g.zustand = "alarm";
    g.uhr = 24;
  }
}

// Kanal-Alligator: stapft auf Golda zu, nimmt Anlauf, holt mit der Rohrzange aus
function bewegeAlligator(g, gx, gy, ex, ey) {
  if (!spielstand.flags.alligatorGesehen) {
    spielstand.flags.alligatorGesehen = true;
    zeigeText(TEXTE.alligator.auftritt);
    return;
  }
  if (g.zustand === "umgekippt") {
    if (g.uhr <= 0) {
      // steht auf und wischt das Öl weg – Golda braucht eine neue Lache
      g.zustand = "aufstehen"; g.uhr = 60;
      lachen = lachen.filter((l) => !(Math.abs(l.s * KACHEL - g.x) < 24 && Math.abs(l.z * KACHEL - g.y) < 24));
    }
    return;
  }
  if (g.zustand === "aufstehen") {
    if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 120; }
    return;
  }
  if (g.zustand === "anlauf") {
    const r = RICHTUNG[g.richtung];
    if (!gegnerSchritt(g, r.x * 2.2, r.y * 2.2) || g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 90; }
    return;
  }
  if (g.zustand === "angriff") {
    if (g.uhr <= 0) { g.zustand = "laufen"; g.uhr = 70; }
    return;
  }
  // laufen
  g.richtung = richtungZu(gx - ex, gy - ey);
  const r = RICHTUNG[g.richtung];
  gegnerSchritt(g, r.x * 0.6, r.y * 0.6);
  const d = Math.hypot(gx - ex, gy - ey);
  if (d < 26) { g.zustand = "angriff"; g.uhr = 30; }
  else if (g.uhr <= 0) { g.zustand = "anlauf"; g.uhr = 70; }
}

// Rattenkönig:
//  thron     – sitzt auf der Toilette, wirft Klopapier, ruft Ratten, ist unverwundbar
//  benommen  – vom Pömpel heruntergesaugt, liegt kurz da (verwundbar)
//  laeuft    – läuft auf Golda zu und wirft (verwundbar)
//  zurueck   – läuft zurück zum Thron
//  besiegt   – liegt am Boden, dann verschwindet er
const THRON = { x: 4 * KACHEL, y: 2 * KACHEL };

function koenigWirft(g, ex, ey) {
  const gx = golda.x + 8, gy = golda.y + 8;
  const dx = gx - ex, dy = gy - ey, len = Math.hypot(dx, dy) || 1;
  geschosse.push({ x: ex - 4, y: ey - 4, dx: dx / len * 1.05, dy: dy / len * 1.05, zeit: 220 });
  g.wirft = 20;
}

function bewegeKoenig(g) {
  if (g.wirft > 0) g.wirft--;
  if (g.getroffen > 0) g.getroffen--;

  if (g.zustand === "besiegt") {
    if (g.uhr <= 0) g.leben = 0;
    return;
  }
  if (g.zustand === "thron") {
    g.richtung = "unten";
    if (g.uhr <= 0) {
      koenigWirft(g, g.x + 8, g.y + 22);   // unterhalb der Toilette loswerfen
      g.uhr = 130 + Math.floor(Math.random() * 50);
    }
    if (--g.bruell <= 0) {
      g.bruell = 480;
      g.brueltGerade = 40;
      if (gegner.filter((x) => x.typ === "ratte").length < 2) {
        for (const s of [1, 8]) {
          const neu = erzeugeGegner([s, 4, "ratte"]);
          puffAn(neu.x, neu.y);
          gegner.push(neu);
        }
      }
    }
    if (g.brueltGerade > 0) g.brueltGerade--;
    return;
  }
  if (g.zustand === "benommen") {
    if (g.uhr <= 0) { g.zustand = "laeuft"; g.uhr = 360; g.trefferRunde = 0; }
    return;
  }
  const ex = g.x + 8, ey = g.y + 8;
  if (g.zustand === "laeuft") {
    const gx = golda.x + 8, gy = golda.y + 8;
    g.richtung = richtungZu(gx - ex, gy - ey);
    const r = RICHTUNG[g.richtung];
    if (Math.hypot(gx - ex, gy - ey) > 20) gegnerSchritt(g, r.x * 0.7, r.y * 0.7);
    if (g.uhr % 140 === 70) koenigWirft(g, ex, ey);
    if (g.uhr <= 0 || g.trefferRunde >= 2) { g.zustand = "zurueck"; g.uhr = 400; }
    return;
  }
  if (g.zustand === "zurueck") {
    // erst unter den Thron laufen, dann hinaufklettern
    const zx = THRON.x, zy = THRON.y + KACHEL;
    const dx = zx - g.x, dy = zy - g.y;
    if (Math.abs(dx) > 1) { g.richtung = dx < 0 ? "links" : "rechts"; gegnerSchritt(g, Math.sign(dx), 0); }
    else if (Math.abs(dy) > 1) { g.richtung = dy < 0 ? "oben" : "unten"; gegnerSchritt(g, 0, Math.sign(dy)); }
    if ((Math.abs(dx) <= 1 && Math.abs(dy) <= 1) || g.uhr <= 0) {
      g.x = THRON.x; g.y = THRON.y; g.zustand = "thron"; g.uhr = 60; g.bruell = 120;
      g.box = { ox: -8, oy: -14, w: 32, h: 30 };
      puffAn(g.x, g.y);
    }
  }
}

// Der Pömpel saugt den König vom Thron
function koenigRunter(g) {
  g.zustand = "benommen";
  g.uhr = 70;
  g.x = THRON.x;
  g.y = THRON.y + KACHEL + 2;
  g.box = { ox: -2, oy: -8, w: 20, h: 24 };
  g.getroffen = 70;
  puffAn(g.x, g.y);
}

// ---------- Bosskampf: Gittertor schließt sich, Speicherpunkt im Raum davor ----------
let bosstorZu = false;
let bossKampf = false;

function pruefeBosstor() {
  const b = aktuellerBildschirm();
  if (!b.bosstor || bosstorZu || spielstand.flags[b.bosstor.boss]) return;
  if (golda.x + GOLDA_FUSS.r >= b.bosstor.innen) return;   // erst ganz hineingehen
  bosstorZu = true;
  bossKampf = true;
  // Wer verliert, wacht im Raum davor wieder auf
  spielstand.ort = { ...b.bosstor.aufwachen };
  staende[platz] = spielstand;
  schreibeAlleStaende();
  for (const [s, z] of b.bosstor.felder) { setzeKachel(s, z, "g"); puffAn(s * KACHEL, z * KACHEL); }
  beben = 20;
  const erstesMal = !spielstand.flags.koenigGesehen;
  spielstand.flags.koenigGesehen = true;
  zeigeText(erstesMal ? TEXTE.koenig.auftritt.concat(TEXTE.koenig.tipp) : TEXTE.koenig.auftritt);
}

function oeffneBosstor() {
  const b = aktuellerBildschirm();
  if (!b.bosstor) return;
  for (const [s, z] of b.bosstor.felder) { setzeKachel(s, z, "u"); puffAn(s * KACHEL, z * KACHEL); }
  bossKampf = false;
}

function bossBesiegt(g) {
  spielstand.flags[g.typ] = true;
  for (let i = 0; i < 4; i++) puffAn(g.x + (i % 2) * 12 - 6, g.y + Math.floor(i / 2) * 12 - 10);
  beben = 30;
  karte = baueKarte(ort.gebiet, ort.bx, ort.by);   // z. B. Ausgang öffnet sich
  if (g.typ === "alligator") {
    sachen.push({ art: "herz", x: g.x + 4, y: g.y + 4, zeit: 900 });
    zeigeText(TEXTE.alligator.besiegt);
  } else {
    gegner = gegner.filter((x) => x === g);   // alle Ratten verschwinden
    geschosse = [];
    ladeGegenstaende();
    oeffneBosstor();
    zeigeText(TEXTE.koenig.besiegt);
  }
  speichern();
}

function aktualisiereGeschosse() {
  for (const p of geschosse) {
    p.x += p.dx; p.y += p.dy; p.zeit--;
    if (kachelZeichen(Math.floor((p.x + 4) / KACHEL), Math.floor((p.y + 4) / KACHEL)) !== "v" && istFest(p.x + 4, p.y + 4)) p.zeit = 0;
    if (p.zeit > 0 && ueberlappen({ x: p.x + 1, y: p.y + 1, w: 6, h: 6 }, koerper(golda))) {
      goldaGetroffen(1, p.x, p.y);
      p.zeit = 0;
    }
  }
  geschosse = geschosse.filter((p) => p.zeit > 0);
}

// =====================================================
//  ZEICHNEN
// =====================================================
function zeichneLachen() {
  for (const l of lachen) {
    if (l.zeit < 90 && Math.floor(l.zeit / 4) % 2 === 0) continue;
    ctx.drawImage(FERTIG[l.art === "oel" ? "oelLache" : l.art === "sporen" ? "sporen" : "schleim"], l.s * KACHEL, l.z * KACHEL);
  }
}

function zeichneGegenstaende() {
  for (const g of gegenstaende) {
    const hopp = Math.floor(bildZaehler / 15) % 2;   // leicht wippen, damit man's sieht
    ctx.drawImage(FERTIG[GEGENSTAND_BILD[g.art]], Math.round(g.x), Math.round(g.y) - hopp);
  }
  for (const p of geschosse) ctx.drawImage(FERTIG[p.art || "klopapier"], Math.round(p.x), Math.round(p.y));
}

function zeichneGegner() {
  for (const g of gegner) {
    if (g.schutz > 0 && Math.floor(g.schutz / 2) % 2 === 0) continue;
    const lauf = Math.floor(bildZaehler / 10) % 2;
    let bild, spiegeln = false, kopfueber = false, wdy = 0;

    if (g.typ === "matschling") {
      bild = g.hupf > 0 || Math.floor(bildZaehler / 20) % 2 === 0 ? "matsch2" : "matsch1";
    } else if (g.typ === "schnecke") {
      bild = "schnecke_" + g.richtung + (lauf ? "1" : "2");
    } else if (g.typ === "alligator") {
      const pose = g.zustand === "angriff" ? "angriff" : ["umgekippt", "aufstehen"].includes(g.zustand) ? "steht" : lauf ? "lauf1" : "lauf2";
      bild = "alli_" + (g.zustand === "umgekippt" ? "unten" : g.richtung) + "_" + pose;
      kopfueber = g.zustand === "umgekippt";
    } else if (g.typ === "rattenkoenig") {
      if (g.zustand === "thron") {
        const pose = g.wirft > 0 ? "wirft" : g.brueltGerade > 0 ? "bruellt" : "sitzt";
        bild = "koenig_unten_" + pose;
      } else {
        // leere Toilette bleibt stehen
        zeichneFigur(FERTIG.toilette, THRON.x, THRON.y, false);
        if (g.zustand === "besiegt") bild = "rk_besiegt";
        else if (g.getroffen > 0) { bild = "rk_getroffen"; spiegeln = g.richtung === "links"; }
        else if (g.wirft > 0) { bild = "rk_werfen"; spiegeln = g.richtung === "links"; }
        else if (g.richtung === "rechts" || g.richtung === "links") { bild = lauf ? "rk_lauf1" : "rk_lauf2"; spiegeln = g.richtung === "links"; }
        else bild = g.richtung === "oben" ? "rk_hinten" : "rk_vorne";
      }
    } else if (WALD_GEGNER.includes(g.typ)) {
      const w = waldGegnerBild(g, lauf);
      bild = w.bild; spiegeln = w.spiegeln; wdy = w.dy;
    } else {
      // Ratte, Salzratte, Kakerlake, Silberfisch
      let pose = g.richtung;
      if (g.zustand === "alarm") pose = "alarm";
      else if ((g.zustand === "renn" || g.zustand === "fliegen") && (g.richtung === "links" || g.richtung === "rechts" || g.zustand === "fliegen")) {
        pose = "renn";
        spiegeln = g.richtung === "links";
      }
      bild = g.typ + "_" + pose;
    }
    const b = FERTIG[bild];
    let x = Math.round(g.x), y = Math.round(g.y) + wdy;
    if (g.typ === "rattenkoenig" && g.zustand === "laeuft" && (g.richtung === "oben" || g.richtung === "unten")) y -= lauf;
    if (kopfueber) {
      ctx.save();
      ctx.translate(x + 8, y + 8);
      ctx.scale(1, -1);
      ctx.drawImage(b, -Math.round(b.width / 2), -Math.round(b.height / 2));
      ctx.restore();
    } else zeichneFigur(b, x, y, spiegeln);

    // Kringel: benommen
    if (g.zustand === "dreht" || g.zustand === "umgekippt" || g.zustand === "benommen") {
      const w = bildZaehler / 8;
      ctx.drawImage(FERTIG.stern, x + 4 + Math.round(Math.cos(w) * 8), y - 10 + Math.round(Math.sin(w) * 3));
    }
    if (g.zustand === "alarm") zeichneText("!", x + 6, y - 12, 3);
  }
}

// Leiste: Gadget auf B, Schlüssel
function zeichneBSlot(y0) {
  const was = spielstand.auswahlB;
  if (!was || !hatGadget(was)) return;
  ctx.drawImage(FERTIG[GADGET_INFO[was].bild], 9, y0 + 4);
  if (was === "bomben") zeichneText(zahl(golda.bomben, 2), 18, y0 + 5);
}

function zeichneSchluessel(y0) {
  const n = spielstand.schluessel || 0;
  if (n <= 0) return;
  ctx.drawImage(FERTIG.iconSchluessel, 92, y0 + 4);
  zeichneText(String(n), 101, y0 + 5);
}

// =====================================================
//  RUTSCHROHR: Golda rutscht durch die Kanalisation
//  und schießt im Dorf aus dem Gully
// =====================================================
let rohrRutsche = null;
// (golda.sprung zählt in aktualisiereSzene herunter)
const RUTSCH_DAUER = 130;

function starteRutsche(ziel) {
  rohrRutsche = { ziel, t: 0 };
  gegner = []; geschosse = []; lachen = [];
  modus = "rutsche";
}

function aktualisiereRutsche() {
  rohrRutsche.t++;
  if (rohrRutsche.t < RUTSCH_DAUER) return;
  const z = rohrRutsche.ziel;
  rohrRutsche = null;
  betreteBildschirm(z.gebiet, z.bx, z.by);
  golda.x = z.x; golda.y = z.y;
  golda.richtung = "unten";
  golda.laeuft = false;
  tuerGesperrt = true;
  const gs = Math.floor((z.x + 8) / KACHEL), gz = Math.floor((z.y + 12) / KACHEL) - 1;
  starteSzene([
    { art: "tu", was: () => { puffAn(gs * KACHEL, gz * KACHEL); golda.sprung = 30; beben = 8; } },
    { art: "warte", zeit: 32 },
    { art: "text", texte: TEXTE.rutsche },
  ]);
}

function zeichneRutsche() {
  const t = rohrRutsche.t;
  // dunkles Rohr, dessen Ringe an Golda vorbeisausen
  ctx.fillStyle = FARBEN[3];
  ctx.fillRect(0, 0, BREITE, ZEILEN * KACHEL);
  ctx.fillStyle = FARBEN[2];
  ctx.fillRect(30, 0, 4, ZEILEN * KACHEL);
  ctx.fillRect(126, 0, 4, ZEILEN * KACHEL);
  for (let i = 0; i < 6; i++) {
    const y = ((i * 26 - t * 5) % 156 + 156) % 156 - 14;
    ctx.fillStyle = FARBEN[1];
    ctx.fillRect(30, y, 100, 3);
    ctx.fillStyle = FARBEN[2];
    ctx.fillRect(30, y + 3, 100, 2);
  }
  // Golda dreht sich beim Rutschen
  const seiten = ["unten", "rechts", "oben", "links"];
  const r = seiten[Math.floor(t / 5) % 4];
  const bild = r === "unten" ? "goldaUnten" : r === "oben" ? "goldaOben" : "goldaSeite";
  const wackel = Math.round(Math.sin(t / 4) * 10);
  zeichneFigur(FERTIG[bild], 72 + wackel, 56, r === "links");
  if (Math.floor(t / 10) % 2 === 0) zeichneTextMitte("WUUUSCH!", 112, 0);
  zeichneLeiste();
}

// ---------- Game Over: wo geht es weiter? ----------
// Im Dungeon am Anfang, beim Zwischenboss im Raum davor, beim Endboss im Vorraum (siehe pruefeBosstor)
function setzeNeustart() {
  if (bossKampf) return;   // Endboss: Speicherpunkt wurde schon beim Hineingehen gesetzt
  const b = aktuellerBildschirm();
  if (b.neustartDavor && !spielstand.flags[b.neustartDavor.ausser]) {
    spielstand.ort = { ...b.neustartDavor.ort };
    return;
  }
  const g = GEBIETE[ort.gebiet];
  if (g && g.neustart) spielstand.ort = { ...g.neustart };
}

// ---------- Die Ratten-Republik: Dank nach dem Sieg über den Rattenkönig ----------
function pruefeRepublik() {
  if (!spielstand.flags.rattenkoenig || spielstand.flags.republik) return;
  if (ort.gebiet !== "kanal" || ort.bx !== 0 || ort.by !== 3) return;
  spielstand.flags.republik = true;
  gegner = [];
  golda.richtung = "rechts";
  const ratte = { id: "republik", art: "ratte", bild: "ratte_links", x: 144, y: 52 };
  figuren.push(ratte);
  starteSzene([
    { art: "warte", zeit: 20 },
    { art: "laufe", wer: "republik", x: golda.x + 26, y: 52, tempo: 1.5 },
    { art: "tu", was: () => { ratte.bild = "ratte_links"; } },
    { art: "text", texte: TEXTE.republik.danke },
    { art: "tu", was: () => {
      // Taler regnen rund um Golda herunter
      for (let i = 0; i < 6; i++) {
        const x = golda.x + 14 + (i % 3) * 16, y = (i < 3 ? 52 : 68);
        sachen.push({ art: "taler", x, y, zeit: 1200 });
        puffAn(x - 4, y - 4);
      }
    } },
    { art: "warte", zeit: 40 },
    { art: "text", texte: TEXTE.republik.tschuess },
    { art: "laufe", wer: "republik", x: 170, y: 52, tempo: 2, weg: true },
  ]);
}

// Bilder für den Wahlkampf der Ratten-Republik
BILDER.absperrung = [
  "................",
  "................",
  ".33333333333333.",
  ".30022002200223.",
  ".30022002200223.",
  ".33333333333333.",
  ".3............3.",
  ".3............3.",
  ".33333333333333.",
  ".32200220022003.",
  ".32200220022003.",
  ".33333333333333.",
  ".3............3.",
  ".3............3.",
  "333..........333",
  "................",
];
BILDER.wahlschild = [
  ".33333333333333.",
  ".30000000000003.",
  ".30300303333303.",
  ".30033003000003.",
  ".30033003333303.",
  ".30300303000003.",
  ".30000000000003.",
  ".33333333333333.",
  "......3223......",
  "......3223......",
  "......3223......",
  "......3223......",
  "......3223......",
  ".....333333.....",
  "................",
  "................",
];
FERTIG.absperrung = baueBild(BILDER.absperrung);
FERTIG.wahlschild = baueBild(BILDER.wahlschild);
