// =====================================================
//  INTRO-FILM
//  Golda und Dana am Strand -> Kamera fährt nach oben
//  (wie bei Zelda) über Dorf und Wald bis zum
//  Alchemistenschloss -> KA-WUMM! -> Titel
//  Jede Taste überspringt den Film.
// =====================================================

const FILM_STAPEL = [            // von oben nach unten, jeweils ein Bildschirm (128 px)
  { gebiet: "wald", bx: 1, by: 1 },
  { gebiet: "wald", bx: 1, by: 2 },
  { gebiet: "insel", bx: 1, by: 0 },
  { gebiet: "insel", bx: 1, by: 1 },
  { gebiet: "insel", bx: 1, by: 2 },
];
const FILM_SCHLOSS_H = 133;                       // Höhe des Schlossbilds                       // Berg mit Schloss über dem Wald
const FILM_H = FILM_SCHLOSS_H + FILM_STAPEL.length * ZEILEN * KACHEL;
const FILM_STRAND_Y = FILM_H - ZEILEN * KACHEL;   // oberer Rand des Strand-Bildschirms

let film = null;

function starteFilm(danach) {
  const karten = FILM_STAPEL.map((s) => {
    const k = baueKarte(s.gebiet, s.bx, s.by).map((z) => z.map((c) => (c === "G" ? "p" : c)));   // ohne Brühe: vor der Katastrophe
    return { ...s, k };
  });
  film = { t: 0, kamera: FILM_H - HOEHE, karten, danach, rauch: [], teile: [], blitz: 0, beben: 0, goldaX: 150, danaX: 118 };
  modus = "film";
}

function filmEnde() {
  const danach = film.danach;
  film = null;
  modus = "spiel";
  if (danach) danach();
}

// Ablauf (Bilder pro Sekunde: 60)
//   0-230   Strand: Golda und Dana spazieren nach links
// 230-290   Golda bleibt stehen und schaut nach oben
// 290-...   Kamera fährt hoch bis zum Schloss
//  +70      Ruhe, Rauch aus dem Turm
//  +20      KA-WUMM: Blitz, Beben, Rauchpilz
//  +200     Rauch breitet sich aus, Titel
function aktualisiereFilm() {
  const f = film;
  if (f.t > 20 && (knopfA || knopfB || tasteEnter || tasteStart)) { filmEnde(); return; }
  f.t++;
  if (f.t < 230) { f.goldaX -= 0.45; f.danaX -= 0.47 + Math.sin(f.t / 9) * 0.3; }   // Dana tollt vorneweg
  if (f.t >= 290 && f.kamera > 0) f.kamera = Math.max(0, f.kamera - 1.4);
  if (f.kamera === 0 && !f.oben) f.oben = f.t;
  if (f.oben) {
    const s = f.t - f.oben;
    // kleiner Rauch aus dem Alchemistenturm
    if (s < 70 && s % 12 === 0) f.rauch.push({ x: 129, y: 8, r: 2, dx: 0.1, dy: -0.25, wachs: 0.04, zeit: 90 });
    if (s === 80) {
      f.blitz = 24; f.beben = 60;
      // Zahnräder, Glasscherben und Brocken fliegen davon
      const teile = ["zahnrad", "zahnrad", "scherbe1", "scherbe2", "brocken", "zahnrad", "scherbe1", "brocken"];
      teile.forEach((t, i) => {
        const w = -Math.PI / 2 + (i - 3.5) * 0.35;
        f.teile.push({ art: t, x: 110, y: 30, dx: Math.cos(w) * (1 + Math.random()), dy: Math.sin(w) * (2 + Math.random()), zeit: 120 });
      });
    }
    if (s === 200) f.blitz = 10;   // Rauch verzieht sich: das Schloss ist kaputt
    if (s > 430) filmEnde();
  }
  for (const r of f.rauch) {
    r.x += r.dx; r.y += r.dy; r.r += r.wachs; r.zeit--;
    if (r.truemmer) r.dy += 0.08; else { r.dx *= 0.985; r.dy *= 0.985; }
  }
  f.rauch = f.rauch.filter((r) => r.zeit > 0);
  for (const t of f.teile) { t.x += t.dx; t.y += t.dy; t.dy += 0.06; t.zeit--; }
  f.teile = f.teile.filter((t) => t.zeit > 0);
  if (f.blitz > 0) f.blitz--;
  if (f.beben > 0) f.beben--;
}

function zeichneFilm() {
  const f = film;
  const wackel = f.beben > 0 ? Math.round(Math.sin(f.t * 1.7) * 2) : 0;
  const kam = Math.round(f.kamera) + wackel;
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(0, 0, BREITE, HOEHE);

  // Bildschirme übereinander (mit dem richtigen Aussehen je Gebiet)
  const gebietVorher = ort.gebiet;
  f.karten.forEach((s, i) => {
    const y = FILM_SCHLOSS_H + i * ZEILEN * KACHEL - kam;
    if (y > HOEHE || y < -ZEILEN * KACHEL) return;
    ort.gebiet = s.gebiet;
    zeichneKarte(s.k, 0, y);
  });
  ort.gebiet = gebietVorher;

  // Berg mit Schloss
  zeichneSchlossberg(-kam);

  // Golda und Dana am Strand
  const sy = FILM_STRAND_Y - kam;
  if (sy < HOEHE) {
    const schaut = f.t >= 230;
    const lauf = !schaut && Math.floor(f.t / 10) % 2 === 0;
    zeichneFigur(FERTIG[schaut ? "goldaOben" : lauf ? "goldaSeiteLauf" : "goldaSeite"], f.goldaX, sy + 52, true);
    const dl = Math.floor(f.t / 8) % 2 === 0;
    if (schaut) zeichneFigur(FERTIG.dana_sitzt, f.danaX, sy + 56, true);
    else zeichneFigur(FERTIG[dl ? "dana_lauf1" : "dana_lauf2"], f.danaX, sy + 56, true);
  }

  // Explosion, Rauchwolke, Flammen, Trümmer (Sprites)
  if (f.oben) zeichneExplosion(f.t - f.oben, -kam);

  // Rauch aus dem Schornstein
  for (const r of f.rauch) zeichneRauchwolke(r.x, r.y - kam, r.r, r.truemmer ? 3 : r.gross ? (r.zeit > 40 ? 2 : 1) : 1);

  // Blitz der Explosion
  if (f.blitz > 0 && Math.floor(f.blitz / 3) % 2 === 0) {
    ctx.fillStyle = FARBEN[0];
    ctx.fillRect(0, 0, BREITE, HOEHE);
  }
  if (f.oben) {
    const s = f.t - f.oben;
    if (s > 84 && s < 150) {
      ctx.fillStyle = FARBEN[0]; ctx.fillRect(26, 66, 108, 20);
      ctx.fillStyle = FARBEN[3]; ctx.fillRect(26, 66, 108, 1); ctx.fillRect(26, 85, 108, 1);
      zeichneTextMitte("KA-WUMM!", 69, 3, 2);
    }
    if (s > 230) {
      ctx.fillStyle = FARBEN[3];
      ctx.fillRect(0, 98, BREITE, 30);
      zeichneTextMitte("THE LEGEND OF", 103, 0);
      zeichneTextMitte("GOLDA", 113, 0, 2);
    }
  }
  if (f.t < 200) zeichneTextMitte("A = WEITER", HOEHE - 9, 2);
}

// Rauchwolke als gerasterter Kreis (Game-Boy-Look)
function zeichneRauchwolke(cx, cy, r, farbe) {
  ctx.fillStyle = FARBEN[farbe];
  const rr = Math.ceil(r);
  for (let y = -rr; y <= rr; y++) {
    for (let x = -rr; x <= rr; x++) {
      if (x * x + y * y > r * r) continue;
      const px = Math.round(cx + x), py = Math.round(cy + y);
      if (farbe !== 3 && x * x + y * y > r * r * 0.6 && (px + py) % 2) continue;   // weicher Rand
      ctx.fillRect(px, py, 1, 1);
    }
  }
}

// Der Schlossberg: gemaltes Bild (Burg, Kolben-Kuppel, Schornstein, Wasserfall)
function zeichneSchlossberg(oy) {
  if (oy > HOEHE) return;
  if (schlossKaputt()) {
    // nach der Explosion: zerstörtes Schloss unter einem Himmel voller Rauch
    ctx.drawImage(FERTIG[Math.floor(film.t / 30) % 2 ? "rauchhimmel1" : "rauchhimmel2"], 0, oy);
    ctx.drawImage(FERTIG.bg_schloss_kaputt, 0, oy);
  } else ctx.drawImage(FERTIG.bg_schloss, 0, oy);
}
function schlossKaputt() { return film.oben && film.t - film.oben >= 200; }

// Mitte des Bildes auf (x, y) setzen
function zeichneMittig(name, x, y, oy, faktor = 1) {
  const b = FERTIG[name], w = b.width * faktor, h = b.height * faktor;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(b, Math.round(x - w / 2), Math.round(y - h / 2 + oy), w, h);
}

function zeichneExplosion(s, oy) {
  const f = film;
  if (s < 80 || s >= 200) return;
  // große Rauchwolke wächst über der Kolben-Kuppel
  if (s >= 110) {
    const name = s < 150 ? "wolke1" : s < 190 ? "wolke2" : "wolke3";
    const b = FERTIG[name], faktor = name === "wolke3" ? 1.4 : 1.6;
    const hoch = Math.min(8, (s - 110) * 0.04);
    // Wolke sitzt unten auf der Kuppel und wächst nach oben
    zeichneMittig(name, 104, 40 - (b.height * faktor) / 2 - hoch, oy, faktor);
  }
  // Flammen am Schloss
  if (s > 90) {
    [[98, 44], [122, 38], [128, 52], [86, 50]].forEach(([x, y], i) => {
      zeichneMittig("flamme" + (Math.floor(f.t / 6 + i) % 4), x, y, oy);
    });
  }
  // die Explosion selbst: 6 Bilder
  const bild = Math.floor((s - 80) / 7);
  if (bild <= 5) zeichneMittig("explo" + bild, 110, bild >= 4 ? 14 : 30, oy, 2);
  // Trümmer
  for (const t of f.teile) {
    const name = t.art === "zahnrad" ? "zahnrad" + (Math.floor(f.t / 4) % 4) : t.art;
    zeichneMittig(name, t.x, t.y, oy);
  }
}
