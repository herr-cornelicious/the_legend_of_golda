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
