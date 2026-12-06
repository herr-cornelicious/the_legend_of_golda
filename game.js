// =====================================================
//  THE LEGEND OF GOLDA – Schritt 1
//  Eine Spielfigur läuft über den ersten Bildschirm.
// =====================================================

// ---------- Grundeinstellungen ----------
const BREITE = 160;          // Bildschirm wie beim Game Boy: 160 x 144 Pixel
const HOEHE = 144;
const KACHEL = 16;           // eine Kachel = 16 x 16 Pixel
const SPALTEN = 10;          // 10 Kacheln breit
const ZEILEN = 8;            // 8 Kacheln hoch (unten bleibt Platz für die Leiste)
const LEISTE = 16;           // Höhe der Anzeige unten (Herzen usw.)
const TEMPO = 1;             // Pixel pro Bild (60 Bilder pro Sekunde)

// Die vier Grüntöne des alten Game Boy (0 = hellster, 3 = dunkelster)
const FARBEN = ["#9bbc0f", "#8bac0f", "#306230", "#0f380f"];

const canvas = document.getElementById("spiel");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

// ---------- Pixelbilder (Sprites) ----------
// "." = durchsichtig, 0-3 = Farbe aus FARBEN

const BILDER = {
  // --- Held: nach unten schauen ---
  heldUnten: [
    "......3333......",
    "....33222233....",
    "...3222222223...",
    "..322222222223..",
    "..333333333333..",
    "..300000000003..",
    "..300300003003..",
    "..300000000003..",
    "...3000330003...",
    "....33333333....",
    "...3222222223...",
    "..323222222323..",
    "..303222222303..",
    "...3222222223...",
    "....322..223....",
    "....333..333....",
  ],
  heldUntenLauf: [
    "......3333......",
    "....33222233....",
    "...3222222223...",
    "..322222222223..",
    "..333333333333..",
    "..300000000003..",
    "..300300003003..",
    "..300000000003..",
    "...3000330003...",
    "....33333333....",
    "...3222222223...",
    "..323222222323..",
    "..303222222303..",
    "...3222222223...",
    "....322..33.....",
    "....333.........",
  ],
  // --- Held: nach oben schauen ---
  heldOben: [
    "......3333......",
    "....33222233....",
    "...3222222223...",
    "..322222222223..",
    "..333333333333..",
    "..322222222223..",
    "..322222222223..",
    "..322222222223..",
    "...3222222223...",
    "....33333333....",
    "...3222222223...",
    "..323222222323..",
    "..303222222303..",
    "...3222222223...",
    "....322..223....",
    "....333..333....",
  ],
  heldObenLauf: [
    "......3333......",
    "....33222233....",
    "...3222222223...",
    "..322222222223..",
    "..333333333333..",
    "..322222222223..",
    "..322222222223..",
    "..322222222223..",
    "...3222222223...",
    "....33333333....",
    "...3222222223...",
    "..323222222323..",
    "..303222222303..",
    "...3222222223...",
    "....322..33.....",
    "....333.........",
  ],
  // --- Held: nach rechts schauen (für links wird gespiegelt) ---
  heldSeite: [
    ".....3333.......",
    "...33222233.....",
    "..3222222223....",
    "..32222222223...",
    "..333333333333..",
    "..32200000003...",
    "..32200003003...",
    "..32000000003...",
    "...300000033....",
    "....3333333.....",
    "...32222223.....",
    "...322332223....",
    "...322303223....",
    "...32222223.....",
    "....32223.......",
    "....3333........",
  ],
  heldSeiteLauf: [
    ".....3333.......",
    "...33222233.....",
    "..3222222223....",
    "..32222222223...",
    "..333333333333..",
    "..32200000003...",
    "..32200003003...",
    "..32000000003...",
    "...300000033....",
    "....3333333.....",
    "...32222223.....",
    "...322332223....",
    "...322303223....",
    "...32222223.....",
    "...322..223.....",
    "...333..333.....",
  ],

  // --- Kacheln der Landschaft ---
  gras: [
    "0000000000000000",
    "0000000000000000",
    "0010000000000000",
    "0101000000000000",
    "0000000000000000",
    "0000000000010000",
    "0000000000101000",
    "0000000000000000",
    "0000000000000000",
    "0000000000000000",
    "0000010000000000",
    "0000101000000000",
    "0000000000000000",
    "0000000000000100",
    "0000000000001010",
    "0000000000000000",
  ],
  blumen: [
    "0000000000000000",
    "0003000000000000",
    "0031300000000000",
    "0003000000030000",
    "0002000000313000",
    "0000000000030000",
    "0000000000020000",
    "0000000000000000",
    "0000000000000000",
    "0000030000000000",
    "0000313000000000",
    "0000030000003000",
    "0000020000031300",
    "0000000000003000",
    "0000000000002000",
    "0000000000000000",
  ],
  baum: [
    "....33333333....",
    "..332222222233..",
    ".32222112222223.",
    ".32211222221223.",
    "3222222222112223",
    "3221122222222223",
    "3222222112222123",
    "3222222222222223",
    ".32212222221223.",
    ".32222222222223.",
    "..332222222233..",
    "....33333333....",
    "......3113......",
    "......3113......",
    ".....331133.....",
    "....33333333....",
  ],
  stein: [
    "0000000000000000",
    "0000000000000000",
    "0000033333300000",
    "0003311111133000",
    "0031100011111300",
    "0031001111112300",
    "0310011111112230",
    "0311111111122230",
    "0311111111222230",
    "0311111112222230",
    "0031111222222300",
    "0032222222223300",
    "0003333333333000",
    "0000000000000000",
    "0000000000000000",
    "0000000000000000",
  ],
  weg: [
    "1111111111111111",
    "1111111111111111",
    "1111121111111111",
    "1111111111111111",
    "1111111111111211",
    "1111111111111111",
    "1211111111111111",
    "1111111111111111",
    "1111111112111111",
    "1111111111111111",
    "1111111111111111",
    "1111211111111111",
    "1111111111111111",
    "1111111111112111",
    "1111111111111111",
    "1111111111111111",
  ],
  wasser1: [
    "2222222222222222",
    "2222222222222222",
    "2211122222222222",
    "2122212222222222",
    "2222222222222222",
    "2222222222111222",
    "2222222221222122",
    "2222222222222222",
    "2222222222222222",
    "2222222222222222",
    "2222111222222222",
    "2221222122222222",
    "2222222222222222",
    "2222222222222112",
    "2222222222221221",
    "2222222222222222",
  ],
  wasser2: [
    "2222222222222222",
    "2222222222222222",
    "2222211122222222",
    "2222122212222222",
    "2222222222222222",
    "2222222211122222",
    "2222222122212222",
    "2222222222222222",
    "2222222222222222",
    "2222222222222222",
    "2111222222222222",
    "1222122222222222",
    "2222222222222222",
    "2222222222211122",
    "2222222222122212",
    "2222222222222222",
  ],
  herz: [
    ".33.33..",
    "3223223.",
    "3222223.",
    "3222223.",
    ".32223..",
    "..323...",
    "...3....",
    "........",
  ],
};

// Pixelbilder einmal in kleine Bilder umwandeln (geht beim Zeichnen schneller)
const FERTIG = {};
for (const name in BILDER) {
  const zeilen = BILDER[name];
  const b = zeilen[0].length;
  const h = zeilen.length;
  const c = document.createElement("canvas");
  c.width = b;
  c.height = h;
  const g = c.getContext("2d");
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < b; x++) {
      const z = zeilen[y][x];
      if (z !== "." && z !== undefined) {
        g.fillStyle = FARBEN[Number(z)];
        g.fillRect(x, y, 1, 1);
      }
    }
  }
  FERTIG[name] = c;
}

// ---------- Die Karte des ersten Bildschirms ----------
// T = Baum, R = Stein, W = Wasser, . = Gras, f = Blumen, p = Weg
const KARTE = [
  "TTTTpTTTTT",
  "T..f.p..RT",
  "T.WW.p...T",
  "T.WW.ppp.T",
  "T...f..p.T",
  "TR.....p.T",
  "T..f..Rp.T",
  "TTTTTTTpTT",
];

const KACHELN = {
  "T": { bild: "baum", fest: true },
  "R": { bild: "stein", fest: true },
  "W": { bild: "wasser", fest: true },
  ".": { bild: "gras", fest: false },
  "f": { bild: "blumen", fest: false },
  "p": { bild: "weg", fest: false },
};

function kachelAn(spalte, zeile) {
  if (zeile < 0 || zeile >= ZEILEN || spalte < 0 || spalte >= SPALTEN) return null;
  return KACHELN[KARTE[zeile][spalte]];
}

// Ist an dieser Pixel-Stelle ein Hindernis?
function istFest(px, py) {
  if (px < 0 || py < 0 || px >= BREITE || py >= ZEILEN * KACHEL) return true; // Bildschirmrand
  const k = kachelAn(Math.floor(px / KACHEL), Math.floor(py / KACHEL));
  return k ? k.fest : true;
}

// ---------- Der Held ----------
const held = {
  x: 4 * KACHEL,
  y: 4 * KACHEL,
  richtung: "unten",   // unten, oben, links, rechts
  schritt: 0,          // zählt mit, um die Beine zu bewegen
  laeuft: false,
};

// Nur die Füße stoßen an (wie bei Zelda: der Kopf darf vor Bäume ragen)
const FUSS = { links: 3, rechts: 12, oben: 8, unten: 15 };

function kannStehen(x, y) {
  return (
    !istFest(x + FUSS.links, y + FUSS.oben) &&
    !istFest(x + FUSS.rechts, y + FUSS.oben) &&
    !istFest(x + FUSS.links, y + FUSS.unten) &&
    !istFest(x + FUSS.rechts, y + FUSS.unten)
  );
}

// ---------- Eingabe: Tastatur ----------
const gedrueckt = { oben: false, unten: false, links: false, rechts: false };
const TASTEN = {
  ArrowUp: "oben", KeyW: "oben",
  ArrowDown: "unten", KeyS: "unten",
  ArrowLeft: "links", KeyA: "links",
  ArrowRight: "rechts", KeyD: "rechts",
};

window.addEventListener("keydown", (e) => {
  const r = TASTEN[e.code];
  if (r) { gedrueckt[r] = true; e.preventDefault(); }
});
window.addEventListener("keyup", (e) => {
  const r = TASTEN[e.code];
  if (r) { gedrueckt[r] = false; e.preventDefault(); }
});

// ---------- Eingabe: Touch (Steuerkreuz) ----------
if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
  document.body.classList.add("touch");
}

const kreuz = document.getElementById("steuerkreuz");
let kreuzFinger = null;

function kreuzAuswerten(e) {
  const r = kreuz.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2);
  const dy = e.clientY - (r.top + r.height / 2);
  const tot = r.width * 0.12; // kleine "tote Zone" in der Mitte
  gedrueckt.links = dx < -tot;
  gedrueckt.rechts = dx > tot;
  gedrueckt.oben = dy < -tot;
  gedrueckt.unten = dy > tot;
}
function kreuzLoslassen() {
  kreuzFinger = null;
  gedrueckt.oben = gedrueckt.unten = gedrueckt.links = gedrueckt.rechts = false;
}

kreuz.addEventListener("pointerdown", (e) => {
  kreuzFinger = e.pointerId;
  kreuz.setPointerCapture(e.pointerId);
  kreuzAuswerten(e);
});
kreuz.addEventListener("pointermove", (e) => {
  if (e.pointerId === kreuzFinger) kreuzAuswerten(e);
});
kreuz.addEventListener("pointerup", kreuzLoslassen);
kreuz.addEventListener("pointercancel", kreuzLoslassen);

// ---------- Spiel-Logik ----------
let bildZaehler = 0;

function aktualisieren() {
  bildZaehler++;

  let dx = 0, dy = 0;
  if (gedrueckt.links) dx -= TEMPO;
  if (gedrueckt.rechts) dx += TEMPO;
  if (gedrueckt.oben) dy -= TEMPO;
  if (gedrueckt.unten) dy += TEMPO;

  // Blickrichtung: aktuelle Richtung behalten, solange sie noch gedrückt ist
  if (dx !== 0 || dy !== 0) {
    if (!gedrueckt[held.richtung]) {
      if (dy < 0) held.richtung = "oben";
      else if (dy > 0) held.richtung = "unten";
      else if (dx < 0) held.richtung = "links";
      else held.richtung = "rechts";
    }
  }

  // Erst waagerecht, dann senkrecht bewegen – so rutscht man an Wänden entlang
  if (dx !== 0 && kannStehen(held.x + dx, held.y)) held.x += dx;
  if (dy !== 0 && kannStehen(held.x, held.y + dy)) held.y += dy;

  held.laeuft = dx !== 0 || dy !== 0;
  if (held.laeuft) held.schritt++;
  else held.schritt = 0;
}

// ---------- Zeichnen ----------
function zeichneKarte() {
  const wasserBild = Math.floor(bildZaehler / 40) % 2 === 0 ? "wasser1" : "wasser2";
  for (let z = 0; z < ZEILEN; z++) {
    for (let s = 0; s < SPALTEN; s++) {
      const k = kachelAn(s, z);
      // Unter Bäumen und Steinen liegt Gras
      if (k.bild === "baum") ctx.drawImage(FERTIG.gras, s * KACHEL, z * KACHEL);
      const name = k.bild === "wasser" ? wasserBild : k.bild;
      ctx.drawImage(FERTIG[name], s * KACHEL, z * KACHEL);
    }
  }
}

function zeichneHeld() {
  // Beinbewegung: alle 8 Bilder wechseln
  const phase = Math.floor(held.schritt / 8) % 4; // 0,1,2,3
  const lauf = held.laeuft && (phase === 1 || phase === 3);
  const gespiegeltLauf = phase === 3; // zweiter Schritt = anderes Bein

  let name, spiegeln = false;
  if (held.richtung === "unten") {
    name = lauf ? "heldUntenLauf" : "heldUnten";
    spiegeln = lauf && gespiegeltLauf;
  } else if (held.richtung === "oben") {
    name = lauf ? "heldObenLauf" : "heldOben";
    spiegeln = lauf && gespiegeltLauf;
  } else {
    name = lauf ? "heldSeiteLauf" : "heldSeite";
    spiegeln = held.richtung === "links";
  }

  if (spiegeln) {
    ctx.save();
    ctx.translate(held.x + KACHEL, held.y);
    ctx.scale(-1, 1);
    ctx.drawImage(FERTIG[name], 0, 0);
    ctx.restore();
  } else {
    ctx.drawImage(FERTIG[name], held.x, held.y);
  }
}

function zeichneLeiste() {
  const y0 = ZEILEN * KACHEL;
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(0, y0, BREITE, LEISTE);
  ctx.fillStyle = FARBEN[3];
  ctx.fillRect(0, y0, BREITE, 1);
  // Drei Herzen als Vorgeschmack auf Schritt 3
  for (let i = 0; i < 3; i++) {
    ctx.drawImage(FERTIG.herz, BREITE - 30 + i * 9, y0 + 5);
  }
}

function zeichnen() {
  zeichneKarte();
  zeichneHeld();
  zeichneLeiste();
}

// ---------- Bildschirm-Größe: immer ganze Vielfache, damit Pixel scharf bleiben ----------
function groesseAnpassen() {
  const touch = document.body.classList.contains("touch");
  const platzB = window.innerWidth - (touch ? 44 : 90);
  const platzH = window.innerHeight - (touch ? 300 : 150);
  const passend = Math.min(platzB / BREITE, platzH / HOEHE);
  // ab doppelter Größe ganze Vielfache, sonst einfach so groß wie möglich
  const faktor = passend >= 2 ? Math.floor(passend) : Math.max(1, passend);
  canvas.style.width = BREITE * faktor + "px";
  canvas.style.height = HOEHE * faktor + "px";
}
window.addEventListener("resize", groesseAnpassen);
groesseAnpassen();

// ---------- Hauptschleife (60 Mal pro Sekunde) ----------
let letzteZeit = performance.now();
let rest = 0;
const SCHRITT = 1000 / 60;

function schleife(jetzt) {
  rest += Math.min(jetzt - letzteZeit, 250);
  letzteZeit = jetzt;
  while (rest >= SCHRITT) {
    aktualisieren();
    rest -= SCHRITT;
  }
  zeichnen();
  requestAnimationFrame(schleife);
}
requestAnimationFrame(schleife);
