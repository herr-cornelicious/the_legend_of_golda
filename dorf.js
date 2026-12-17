// =====================================================
//  DORF: neue Kacheln für die Insel, Szenenbild Dorf West
// =====================================================

for (const k in BILDER_DORF) { BILDER[k] = BILDER_DORF[k]; FERTIG[k] = baueBild(BILDER_DORF[k]); }

// Auf der Insel sehen Gras, Weg, Bäume, Häuser usw. jetzt so aus
GEBIETS_BILDER.insel = {
  ".": "dgras", "f": "dblumen", "p": "dweg", "T": "dbaum", "B": "dbusch", "s": "dschild",
  "H": "dwand", "D": "dtuer", "O": "dgully", "Q": "dgully_offen",
  boden: { gras: "dgras", weg: "dweg" },
};
KACHELN.h.untergrund = "gras";           // Dachschrägen sind oben durchsichtig
KACHELN.O.fest = true;                   // über den geschlossenen Gullydeckel läuft man nicht
KACHELN.Q.untergrund = "weg";
KACHELN.O.untergrund = "weg";

const _bildFuerKachelDorf = bildFuerKachel;
bildFuerKachel = function (kachel, k, s, z, wasserBild) {
  if (ort.gebiet === "insel") {
    const c = k[z][s];
    if (c === "h") {                     // Dach: linkes Ende, Mitte, rechtes Ende
      const links = k[z][s - 1] !== "h", rechts = k[z][s + 1] !== "h";
      return links ? "ddach_l" : rechts ? "ddach_r" : "ddach_m";
    }
    if (c === "G") return Math.floor(bildZaehler / 25) % 2 ? "dbruehe1" : "dbruehe2";
  }
  return _bildFuerKachelDorf(kachel, k, s, z, wasserBild);
};

// Auf gemalten Bildschirmen: Felder, die sich geändert haben (Gully offen, Brühe weg),
// werden mit den passenden Kacheln übermalt
const _baueKarteDorf = baueKarte;
baueKarte = function (gebiet, bx, by) {
  const k = _baueKarteDorf(gebiet, bx, by);
  const b = bildschirm(gebiet, bx, by);
  k.uebermalen = [];
  k.uebermalBilder = (b && b.uebermalBilder) || {};
  if (b && b.hintergrund) {
    b.karte.forEach((zeile, z) => zeile.split("").forEach((c, s) => {
      if (k[z][s] !== c) k.uebermalen.push([s, z]);
    }));
  }
  return k;
};
const _zeichneHintergrundDorf = zeichneHintergrund;
zeichneHintergrund = function (k, ox, oy) {
  _zeichneHintergrundDorf(k, ox, oy);
  for (const [s, z] of k.uebermalen || []) {
    const kachel = KACHELN[k[z][s]];
    if (!kachel) continue;
    const x = ox + s * KACHEL, y = oy + z * KACHEL;
    const eigen = k.uebermalBilder[k[z][s]];                // Ausschnitt aus dem Szenenbild selbst
    if (eigen) { ctx.drawImage(FERTIG[eigen], x, y); continue; }
    if (kachel.untergrund) ctx.drawImage(FERTIG[bodenSkin(kachel.untergrund)], x, y);
    ctx.drawImage(FERTIG[bildFuerKachel(kachel, k, s, z)], x, y);
  }
};

// ---------- Springende Fische (z. B. am Strand) ----------
let fischSprung = null;
function zeichneFische() {
  const b = aktuellerBildschirm();
  if (!b || !b.fische || modus === "film") return;
  if (!fischSprung) {
    if (Math.random() < 0.006) fischSprung = { x: 20 + Math.random() * 110, y: 104 + Math.random() * 12, t: 0, links: Math.random() < 0.5 };
    return;
  }
  const f = fischSprung, dauer = 56;
  f.t++;
  const p = f.t / dauer;
  const x = f.x + (f.links ? -1 : 1) * p * 22, y = f.y - Math.sin(p * Math.PI) * 18;
  const bild = FERTIG.fisch;
  if (f.t < 10) ctx.drawImage(FERTIG.spritzer, Math.round(f.x - 4), Math.round(f.y - 2));
  if (f.t > dauer - 10) ctx.drawImage(FERTIG.spritzer, Math.round(f.x + (f.links ? -22 : 22) - 4), Math.round(f.y - 2));
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  if (!f.links) ctx.scale(-1, 1);                    // Bild schaut nach links
  ctx.rotate((p - 0.5) * (f.links ? 1.2 : -1.2));    // Nase hoch, dann runter
  ctx.drawImage(bild, -Math.round(bild.width / 2), -Math.round(bild.height / 2));
  ctx.restore();
  if (f.t >= dauer) fischSprung = null;
}
const _zeichneDekoDorf = zeichneDeko;
zeichneDeko = function () {
  _zeichneDekoDorf();
  zeichneFische();
};
