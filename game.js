// =====================================================
//  THE LEGEND OF GOLDA
//  Schritt 1: Golda läuft über den ersten Bildschirm
//  Schritt 3: Schwert, Gegner, Herzen, Bomben, Büsche
// =====================================================

// ---------- Grundeinstellungen ----------
const BREITE = 160;          // Bildschirm wie beim Game Boy: 160 x 144 Pixel
const HOEHE = 144;
const KACHEL = 16;           // eine Kachel = 16 x 16 Pixel
const SPALTEN = 10;
const ZEILEN = 8;            // 8 Kachelreihen Spielfeld, darunter die Leiste
const TEMPO = 1;             // Goldas Lauftempo (Pixel pro Bild, 60 Bilder/Sek.)

// Vier Grüntöne im Game-Boy-Stil (0 = hellster, 3 = dunkelster)
const FARBEN = ["#e0f0c0", "#8cbf5a", "#3d7a3a", "#0f2f14"];

const canvas = document.getElementById("spiel");
const ctx = canvas.getContext("2d");
ctx.imageSmoothingEnabled = false;

// =====================================================
//  PIXELBILDER  ("." = durchsichtig, 0–3 = Farbe)
// =====================================================
const BILDER = {
  // ---------- GOLDA, die Schildkröte ----------
  // Spitze Zipfelmütze, grüne Irokesen-Strähne, Tunika mit Gurt, Panzer auf dem Rücken
  goldaUnten: [
    ".......3............",
    ".......33...........",
    "......313333........",
    "....3331131333......",
    "...311311113113.....",
    "..31133011331113....",
    ".3133331213333113...",
    ".33300033300033133..",
    ".13300003000033313..",
    "3333333003333333113.",
    "3330333333033333213.",
    "3333333003333333213.",
    "3330000000000033333.",
    "..3000000000033.33..",
    "...33000000033......",
    "..333333333333......",
    ".331313303133133....",
    ".333331131133333....",
    "30033113111133033...",
    "30033133331130003...",
    "30033233303330003...",
    "33333330033333033...",
    ".333311333113333....",
    "..3333333333333.....",
    "..3...33333...3.....",
    ".33....333....33....",
  ],
  goldaUntenLauf: [
    ".......33...........",
    "......313333........",
    "....3331131333......",
    "...311311113113.....",
    "..31133011331113....",
    ".3133331213333113...",
    ".33300033300033133..",
    ".13300003000033313..",
    "3333333003333333113.",
    "3330333333033333213.",
    "3333333003333333213.",
    "3330000000000033333.",
    "..3000000000033.33..",
    "...33000000033......",
    "..333333333333......",
    ".331313303133133....",
    ".333331131133333....",
    "30033113111133033...",
    "30033133331130003...",
    "30033233303330003...",
    "33333330033333033...",
    ".333311333113333....",
    "..3333333333333.....",
    "..3...33333...3.....",
    ".33....333....33....",
    "....................",
  ],
  goldaOben: [
    "......3.........",
    ".....33333......",
    "...333111133....",
    "..33111111113...",
    ".3311111111133..",
    ".3111111111113..",
    "31311111111313..",
    "313111111133113.",
    "313111111333113.",
    "333211112331113.",
    "333221223322233.",
    "..332223333333..",
    "...3222333333...",
    "...3323300333...",
    "...33333333333..",
    "..333331113333..",
    ".33332311313333.",
    ".30332133313303.",
    ".30332311323303.",
    ".30333311333303.",
    ".33333322330333.",
    "...3333333033...",
    "...3333333333...",
    "...3001333003...",
    ".33300033000333.",
  ],
  goldaObenLauf: [
    ".....33333......",
    "...333111133....",
    "..33111111113...",
    ".3311111111133..",
    ".3111111111113..",
    "31311111111313..",
    "313111111133113.",
    "313111111333113.",
    "333211112331113.",
    "333221223322233.",
    "..332223333333..",
    "...3222333333...",
    "...3323300333...",
    "...33333333333..",
    "..333331113333..",
    ".33332311313333.",
    ".30332133313303.",
    ".30332311323303.",
    ".30333311333303.",
    ".33333322330333.",
    "...3333333033...",
    "...3333333333...",
    "...3001333003...",
    ".33300033000333.",
    "................",
  ],
  goldaSeite: [
    ".........33..3......",
    ".........333333.....",
    ".......333311313....",
    ".....331111221113...",
    "....3111111112213...",
    "...31111111133333...",
    "..311111111330033...",
    "..3111231113000033..",
    ".31112311133333333..",
    ".31123311133333333..",
    "3323333221310033003.",
    "3333333321310000003.",
    ".33...3332330000003.",
    ".......33333300033..",
    "......33331333333...",
    ".....33333313133....",
    "....302330033113....",
    "....3331300031133...",
    "....3133300033333...",
    "....3233300033303...",
    "....3333333331333...",
    ".....33033333333....",
    "......333330033.....",
    "........3000033.....",
    ".....3333300003333..",
  ],
  goldaSeiteLauf: [
    ".........333333.....",
    ".......333311313....",
    ".....331111221113...",
    "....3111111112213...",
    "...31111111133333...",
    "..311111111330033...",
    "..3111231113000033..",
    ".31112311133333333..",
    ".31123311133333333..",
    "3323333221310033003.",
    "3333333321310000003.",
    ".33...3332330000003.",
    ".......33333300033..",
    "......33331333333...",
    ".....33333313133....",
    "....302330033113....",
    "....3331300031133...",
    "....3133300033333...",
    "....3233300033303...",
    "....3333333331333...",
    ".....33033333333....",
    "......333330033.....",
    "........3000033.....",
    ".....3333300003333..",
    "....................",
  ],

  // ---------- Spazierstock (die Bilder heißen noch "schwert", später kommt ein echtes Schwert) ----------
  schwertGerade: [
    ".......33.......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    ".....322223.....",
    ".....321123.....",
    "......3333......",
  ],
  schwertSchraeg: [
    "..............32",
    ".............323",
    "............323.",
    "...........323..",
    "..........323...",
    ".........323....",
    "........323.....",
    ".......323......",
    "......323.......",
    ".....323........",
    "....323.........",
    "..3323..........",
    ".2223...........",
    "32223...........",
    ".222............",
    "..3.............",
  ],

  // ---------- Gegner: Matschling ----------
  matsch1: [
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "......3333......",
    "....33222233....",
    "...3222222223...",
    "..322222222223..",
    "..320022220023..",
    "..320322223023..",
    ".32222222222223.",
    ".32222222222223.",
    ".32222111122223.",
    "..333333333333..",
  ],
  matsch2: [
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "....33333333....",
    "..332222222233..",
    ".32200222200223.",
    ".32203222230223.",
    "3222222222222223",
    "3222222222222223",
    "3222211111122223",
    ".33333333333333.",
  ],

  // ---------- Gadgets & Effekte ----------
  bombe: [
    "..........3.3...",
    "...........3....",
    "..........3.3...",
    ".........3......",
    "........3.......",
    ".....333333.....",
    "....33333333....",
    "...3300333333...",
    "...3303333333...",
    "...3333333333...",
    "...3333333333...",
    "...3333333333...",
    "....33333333....",
    ".....333333.....",
    "................",
    "................",
  ],
  puff: [
    "................",
    "...3........3...",
    "....3......3....",
    ".....3....3.....",
    "................",
    "......3333......",
    ".....300003.....",
    "33..30000003..33",
    ".....300003.....",
    "......3333......",
    "................",
    ".....3....3.....",
    "....3......3....",
    "...3........3...",
    "................",
    "................",
  ],
  taler: [
    "..3333..",
    ".300113.",
    "30011123",
    "30111123",
    "30111123",
    "31111223",
    ".312223.",
    "..3333..",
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
  herzHalb: [
    ".33.33..",
    "3223003.",
    "3222003.",
    "3222003.",
    ".32203..",
    "..303...",
    "...3....",
    "........",
  ],
  herzLeer: [
    ".33.33..",
    "3003003.",
    "3000003.",
    "3000003.",
    ".30003..",
    "..303...",
    "...3....",
    "........",
  ],
  iconBombe: [
    ".....3.3",
    "......3.",
    "..3333..",
    ".303333.",
    ".333333.",
    ".333333.",
    "..3333..",
    "........",
  ],
  iconSchwert: [
    "......32",
    ".....323",
    "....323.",
    "...323..",
    "..323...",
    ".323....",
    "323.....",
    "23......",
  ],

  // ---------- Landschaft ----------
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
  busch: [
    "...3333..3333...",
    "..322223322223..",
    ".32211222211223.",
    ".32122222212223.",
    "3222222222222223",
    "3221122222112223",
    "3212222221222223",
    ".32222222222223.",
    ".32222112222223.",
    "3222221222222223",
    "3222222222211223",
    "3211222222122223",
    ".32122222222223.",
    ".32222223222223.",
    "..333333.33333..",
    "................",
  ],
  stein: [
    "................",
    "................",
    ".....333333.....",
    "...3311111133...",
    "..311000111113..",
    "..310011111123..",
    ".31001111111223.",
    ".31111111112223.",
    ".31111111122223.",
    ".31111111222223.",
    "..311112222223..",
    "..322222222233..",
    "...3333333333...",
    "................",
    "................",
    "................",
  ],
  steinRissig: [
    "................",
    "................",
    ".....333333.....",
    "...3311131133...",
    "..311000311113..",
    "..310011131123..",
    ".31001113111223.",
    ".31111131112223.",
    ".31111311122223.",
    ".31111131222223.",
    "..311112322223..",
    "..322222322233..",
    "...3333333333...",
    "................",
    "................",
    "................",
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
};

// Pixelbilder einmal in kleine Bilder umwandeln
const FERTIG = {};
function baueBild(zeilen) {
  const b = Math.max(...zeilen.map((z) => z.length));
  const h = zeilen.length;
  const c = document.createElement("canvas");
  c.width = b;
  c.height = h;
  const g = c.getContext("2d");
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < b; x++) {
      const z = zeilen[y][x];
      if (z !== undefined && z !== ".") {
        g.fillStyle = FARBEN[Number(z)];
        g.fillRect(x, y, 1, 1);
      }
    }
  }
  return c;
}
for (const name in BILDER) FERTIG[name] = baueBild(BILDER[name]);

// Explosion: zwei runde Bilder, per Programm "gemalt"
function baueExplosion(variante) {
  const zeilen = [];
  for (let y = 0; y < 32; y++) {
    let z = "";
    for (let x = 0; x < 32; x++) {
      const d = Math.hypot(x - 15.5, y - 15.5);
      if (d > 15.5) z += ".";
      else if (variante === 0) z += d < 6 ? "0" : d < 10 ? "1" : d < 13 ? "2" : "3";
      else z += d < 5 ? "3" : d < 9 ? "2" : d < 12 ? "0" : (x + y) % 3 === 0 ? "." : "3";
    }
    zeilen.push(z);
  }
  return baueBild(zeilen);
}
FERTIG.explosion1 = baueExplosion(0);
FERTIG.explosion2 = baueExplosion(1);

// =====================================================
//  PIXEL-SCHRIFT (5 x 7) – brauchen wir später auch für Dialoge
// =====================================================
const SCHRIFT = {
  A: [0x7E,0x11,0x11,0x11,0x7E], B: [0x7F,0x49,0x49,0x49,0x36], C: [0x3E,0x41,0x41,0x41,0x22],
  D: [0x7F,0x41,0x41,0x22,0x1C], E: [0x7F,0x49,0x49,0x49,0x41], F: [0x7F,0x09,0x09,0x09,0x01],
  G: [0x3E,0x41,0x49,0x49,0x7A], H: [0x7F,0x08,0x08,0x08,0x7F], I: [0x00,0x41,0x7F,0x41,0x00],
  J: [0x20,0x40,0x41,0x3F,0x01], K: [0x7F,0x08,0x14,0x22,0x41], L: [0x7F,0x40,0x40,0x40,0x40],
  M: [0x7F,0x02,0x0C,0x02,0x7F], N: [0x7F,0x04,0x08,0x10,0x7F], O: [0x3E,0x41,0x41,0x41,0x3E],
  P: [0x7F,0x09,0x09,0x09,0x06], Q: [0x3E,0x41,0x51,0x21,0x5E], R: [0x7F,0x09,0x19,0x29,0x46],
  S: [0x46,0x49,0x49,0x49,0x31], T: [0x01,0x01,0x7F,0x01,0x01], U: [0x3F,0x40,0x40,0x40,0x3F],
  V: [0x1F,0x20,0x40,0x20,0x1F], W: [0x3F,0x40,0x38,0x40,0x3F], X: [0x63,0x14,0x08,0x14,0x63],
  Y: [0x07,0x08,0x70,0x08,0x07], Z: [0x61,0x51,0x49,0x45,0x43],
  0: [0x3E,0x51,0x49,0x45,0x3E], 1: [0x00,0x42,0x7F,0x40,0x00], 2: [0x42,0x61,0x51,0x49,0x46],
  3: [0x21,0x41,0x45,0x4B,0x31], 4: [0x18,0x14,0x12,0x7F,0x10], 5: [0x27,0x45,0x45,0x45,0x39],
  6: [0x3C,0x4A,0x49,0x49,0x30], 7: [0x01,0x71,0x09,0x05,0x03], 8: [0x36,0x49,0x49,0x49,0x36],
  9: [0x06,0x49,0x49,0x29,0x1E],
  "!": [0x00,0x00,0x5F,0x00,0x00], ".": [0x00,0x60,0x60,0x00,0x00], ":": [0x00,0x36,0x36,0x00,0x00],
  "-": [0x08,0x08,0x08,0x08,0x08], "?": [0x02,0x01,0x51,0x09,0x06], ",": [0x00,0x50,0x30,0x00,0x00],
  "Ä": [0x78,0x15,0x14,0x15,0x78], "Ö": [0x38,0x45,0x44,0x45,0x38], "Ü": [0x3C,0x41,0x40,0x41,0x3C],
  "=": [0x14,0x14,0x14,0x14,0x14], "'": [0x00,0x00,0x03,0x00,0x00], '"': [0x00,0x03,0x00,0x03,0x00],
  "(": [0x00,0x1C,0x22,0x41,0x00], ")": [0x00,0x41,0x22,0x1C,0x00], "/": [0x20,0x10,0x08,0x04,0x02],
  "+": [0x08,0x08,0x3E,0x08,0x08], ";": [0x00,0x56,0x36,0x00,0x00],
  "<": [0x08,0x14,0x22,0x41,0x00], ">": [0x00,0x41,0x22,0x14,0x08], "_": [0x40,0x40,0x40,0x40,0x40],
  " ": [0,0,0,0,0],
};

function zeichneText(text, x, y, farbe = 3, groesse = 1) {
  ctx.fillStyle = FARBEN[farbe];
  text = text.toUpperCase();
  for (let i = 0; i < text.length; i++) {
    const spalten = SCHRIFT[text[i]] || SCHRIFT[" "];
    for (let sx = 0; sx < 5; sx++) {
      for (let sy = 0; sy < 7; sy++) {
        if (spalten[sx] & (1 << sy)) {
          ctx.fillRect(x + (i * 6 + sx) * groesse, y + sy * groesse, groesse, groesse);
        }
      }
    }
  }
}
function textBreite(text, groesse = 1) { return (text.length * 6 - 1) * groesse; }
function zeichneTextMitte(text, y, farbe = 3, groesse = 1) {
  zeichneText(text, Math.round((BREITE - textBreite(text, groesse)) / 2), y, farbe, groesse);
}

// =====================================================
//  NEUE KACHELN (per Programm gemalt)
// =====================================================
function muster(fn) {
  const zeilen = [];
  for (let y = 0; y < 16; y++) {
    let z = "";
    for (let x = 0; x < 16; x++) z += fn(x, y);
    zeilen.push(z);
  }
  return zeilen;
}
const zufall = (x, y, n) => ((x * 73 + y * 151 + x * y * 7) % n);

Object.assign(BILDER, {
  sand: muster((x, y) => (zufall(x, y, 29) === 0 ? "2" : zufall(x, y, 13) === 0 ? "1" : "0")),
  dach: muster((x, y) => {
    if (y === 0) return "3";
    if (y % 4 === 3) return "3";
    return (x + Math.floor(y / 4) * 2) % 4 < 2 ? "2" : "1";
  }),
  wand: muster((x, y) => (y === 15 ? "3" : x % 4 === 0 ? "2" : "1")),
  tuer: muster((x, y) => {
    if (x >= 4 && x <= 11 && y >= 3) return y === 3 || x === 4 || x === 11 ? "2" : "3";
    return y === 15 ? "3" : x % 4 === 0 ? "2" : "1";
  }),
  fels: muster((x, y) => (y % 5 === 0 ? "3" : zufall(x, y, 11) === 0 ? "1" : "2")),
  hoehle: muster((x, y) => {
    const innen = ((x - 7.5) ** 2) / 36 + ((y - 16) ** 2) / 150 < 1;
    const rand = ((x - 7.5) ** 2) / 56 + ((y - 16) ** 2) / 196 < 1;
    if (innen) return "3";
    if (rand) return "1";
    return y % 5 === 0 ? "3" : "2";
  }),
  boden: muster((x, y) => (y % 4 === 3 ? "2" : (x + (Math.floor(y / 4) % 2) * 8) % 16 === 0 ? "2" : "1")),
  innenwand: muster((x, y) => (y < 3 ? "3" : y === 15 ? "3" : x % 8 === 0 ? "3" : y === 3 ? "1" : "2")),
  matte: muster((x, y) => {
    if (x >= 2 && x <= 13 && y >= 2 && y <= 13) {
      if (x === 2 || x === 13 || y === 2 || y === 13) return "3";
      return (x + y) % 4 < 2 ? "2" : "0";
    }
    return y % 4 === 3 ? "2" : "1";
  }),
  // ---------- Figuren & Dinge ----------
  goldie: [
    "....33333333....",
    "...3000000003...",
    "...3002222003...",
    ".33333333333333.",
    ".3000000000003..",
    ".3000000000003..",
    ".3003300033003..",
    ".3003300033003..",
    ".3000030300003..",
    "..30000000003...",
    "...33222222233..",
    "..303222222303..",
    "..303222222303..",
    "..303222222303..",
    "...3222222223...",
    "...3003..3003...",
  ],
  erle: [
    "........33.3........",
    "......33313133......",
    "...33.33111113.33...",
    "..3113311111113113..",
    "..3333333111333313..",
    "..3330003333000333..",
    "...33033033303333...",
    "..3333003333300333..",
    ".331133303330333133.",
    "..31111000300011133.",
    ".331113333333311133.",
    "..3311103000311113..",
    "...331113000311333..",
    "....333333003333....",
    "...33303233333033...",
    "...303333333333033..",
    "..3303003333300003..",
    "..3003003131303303..",
    ".333330031113033333.",
    "3331330033333033333.",
    "3333330033333003333.",
    ".33300003223300033..",
    "..3330003333300033..",
    "...33333333333333...",
    "...33013333311333...",
  ],
  dana1: [
    "................",
    "................",
    "................",
    "................",
    "................",
    "..........333...",
    "...3.....32223..",
    "..323...3322023.",
    "...323..32222233",
    "....33332222223.",
    "....3222222223..",
    "....3211111223..",
    "....3222222223..",
    "....3333333333..",
    ".....3.3..3.3...",
    ".....3.3..3.3...",
  ],
  dana2: [
    "................",
    "................",
    "................",
    "................",
    "................",
    "..........333...",
    "..3......32223..",
    ".323....3322023.",
    "..323...32222233",
    "....33332222223.",
    "....3222222223..",
    "....3211111223..",
    "....3222222223..",
    "....3333333333..",
    "....3...3.3...3.",
    "...3....3.3....3",
  ],
  kaffee: [
    "................",
    "..333333333333..",
    "..322222222223..",
    "..320000000023..",
    "..320303030023..",
    "..322222222223..",
    "..322333333223..",
    "..3223....3223..",
    "..3223.33.3223..",
    "..3223....3223..",
    "..3223.00.3223..",
    "..3223.03.3223..",
    "..322333333223..",
    "..322222222223..",
    "..333333333333..",
    "................",
  ],
  schild: [
    "................",
    "................",
    ".33333333333333.",
    ".30000000000003.",
    ".30333033303003.",
    ".30000000000003.",
    ".30330333033003.",
    ".30000000000003.",
    ".33333333333333.",
    "......3223......",
    "......3223......",
    "......3223......",
    "......3223......",
    ".....332233.....",
    "................",
    "................",
  ],
  nashorn: [
    ".........33.........",
    ".......333133.......",
    "......33111113......",
    ".......3131333......",
    "........3333........",
    "........3333........",
    "....333.33333.33....",
    "....3033003033333...",
    ".....33333003333....",
    ".....3333300333.....",
    ".....31330003303....",
    ".....30003333013....",
    "..33330000000003333.",
    ".333330000003003333.",
    ".3302333000003332033",
    ".3222033333333332213",
    "33300330333333330033",
    ".333331130003113333.",
    ".331331113333113313.",
    ".3333333303333333333",
    ".3003333333333330003",
    ".3003311111111133003",
    ".3333333333333333333",
    ".....33333333333.3..",
    ".....3..13331..3....",
    "...333...333...333..",
  ],
  bett: [
    ".33333333333333.",
    "3000000000000003",
    "3000000000000003",
    "3333333333333333",
    "3222222222222223",
    "3212222222222123",
    "3222222122222223",
    "3222222222222223",
    "3221222222212223",
    "3222222222222223",
    "3222212222222223",
    "3222222222122223",
    "3333333333333333",
    "32............23",
    "33............33",
    "................",
  ],
  regal: [
    "3333333333333333",
    "3222222222222223",
    "3230313012303123",
    "3230313012303123",
    "3230313012303123",
    "3333333333333333",
    "3222222222222223",
    "3203132301303023",
    "3203132301303023",
    "3203132301303023",
    "3333333333333333",
    "3222222222222223",
    "3222222222222223",
    "3333333333333333",
    "32............23",
    "33............33",
  ],
  tisch: [
    "................",
    "................",
    ".33333333333333.",
    "3000000000000013",
    "3011111111111113",
    "3011111111111123",
    "3111111111111123",
    "3222222222222223",
    ".33333333333333.",
    "..32........23..",
    "..32........23..",
    "..32........23..",
    "..33........33..",
    "................",
    "................",
    "................",
  ],
  kessel: [
    "....0...0.......",
    "......0....0....",
    "...0....0.......",
    "..333333333333..",
    ".31111111111113.",
    ".33333333333333.",
    "..322222222223..",
    ".32222222222223.",
    ".32122222222223.",
    ".32122222222223.",
    ".32222222222223.",
    "..322222222223..",
    "...3322222233...",
    "....33333333....",
    "...33......33...",
    "................",
  ],
  bruehe: muster((x, y) => {
    const blasen = [[4, 4, 2.5], [11, 9, 2], [5, 12, 1.5], [12, 2, 1.5]];
    for (const [bx, by, r] of blasen) {
      const d = Math.hypot(x - bx, y - by);
      if (d < r - 0.8) return "1";
      if (d < r + 0.4) return "3";
    }
    return zufall(x, y, 9) === 0 ? "3" : "2";
  }),
  gully: muster((x, y) => {
    const d = Math.hypot(x - 7.5, y - 7.5);
    if (d < 6) return y % 3 === 0 ? "3" : "2";
    if (d < 7.3) return "3";
    return y % 4 === 3 ? "2" : "1";
  }),
  dboden: muster((x, y) => (x % 8 === 0 || y % 8 === 0 ? "2" : (x % 8 === 1 && y % 8 === 1) ? "0" : "1")),
  mauer: muster((x, y) => {
    if (y % 8 === 0) return "3";
    if (x % 8 === (Math.floor(y / 8) % 2) * 4) return "3";
    return y % 8 === 1 ? "1" : "2";
  }),
  treppe: muster((x, y) => {
    if (x === 0 || x === 15) return "3";
    return y % 4 < 2 ? "1" : y % 4 === 2 ? "2" : "3";
  }),
});
for (const name in BILDER) if (!FERTIG[name]) FERTIG[name] = baueBild(BILDER[name]);

// =====================================================
//  KARTE
// =====================================================
const KACHELN = {
  // draußen
  "T": { bild: "baum", fest: true, untergrund: "gras" },
  "R": { bild: "stein", fest: true, untergrund: "auto" },
  "C": { bild: "steinRissig", fest: true, sprengbar: true, untergrund: "auto" },
  "B": { bild: "busch", fest: true, schneidbar: true, untergrund: "gras" },
  "W": { bild: "wasser", fest: true },
  "M": { bild: "wasser", fest: true },
  ".": { bild: "gras", fest: false },
  "f": { bild: "blumen", fest: false },
  "p": { bild: "weg", fest: false },
  "S": { bild: "sand", fest: false },
  "h": { bild: "dach", fest: true },
  "H": { bild: "wand", fest: true },
  "D": { bild: "tuer", fest: false, tuer: true },
  "K": { bild: "fels", fest: true },
  "L": { bild: "hoehle", fest: false, tuer: true },
  // drinnen
  "w": { bild: "innenwand", fest: true },
  "b": { bild: "boden", fest: false },
  "e": { bild: "matte", fest: false, tuer: true },
  "t": { bild: "tisch", fest: true, untergrund: "boden" },
  "k": { bild: "kessel", fest: true, untergrund: "boden" },
  // Dungeon
  "x": { bild: "mauer", fest: true },
  "d": { bild: "dboden", fest: false },
  "a": { bild: "treppe", fest: false, tuer: true },
  "N": { bild: "nashorn", fest: true, untergrund: "sand", sprich: "wache" },  // Wache der Behörde
  "G": { bild: "bruehe", fest: true, sprich: "bruehe" },      // übergelaufene Kanalisation
  "O": { bild: "gully", fest: false, sprich: "gully" },       // Gullydeckel (später: Eingang Kanalisation)
  "y": { bild: "bett", fest: true, untergrund: "boden", sprich: "bett" },      // Speicherpunkt
  "r": { bild: "regal", fest: true, untergrund: "boden" },
  "c": { bild: "kaffee", fest: true, untergrund: "boden", sprich: "kaffee" },  // Herzen auffüllen
  "s": { bild: "schild", fest: true, untergrund: "gras", sprich: "schild" },
};
// Was nach dem Sprengen eines Steins übrig bleibt
function bodenNachSprengen(gebiet) { return GEBIETE[gebiet].art === "dungeon" ? "d" : "p"; }

// Wo ist Golda gerade? (Gebiet + Bildschirm)
const ort = { gebiet: START.gebiet, bx: START.bx, by: START.by };
let karte = []; // veränderbare Kopie des aktuellen Bildschirms

function bildschirm(gebiet, bx, by) {
  const g = GEBIETE[gebiet];
  if (!g || by < 0 || by >= g.raster.length) return null;
  return g.raster[by][bx] || null;
}
function aktuellerBildschirm() { return bildschirm(ort.gebiet, ort.bx, ort.by); }
function ortSchluessel(s, z) { return ort.gebiet + ":" + ort.bx + ":" + ort.by + ":" + s + ":" + z; }

function baueKarte(gebiet, bx, by) {
  const k = bildschirm(gebiet, bx, by).karte.map((z) => z.split(""));
  // gesprengte Steine bleiben weg
  for (const eintrag of spielstand.gesprengt) {
    const t = eintrag.split(":");
    if (t[0] === gebiet && Number(t[1]) === bx && Number(t[2]) === by) {
      k[Number(t[4])][Number(t[3])] = bodenNachSprengen(gebiet);
    }
  }
  wendeVerschobenAn(k, gebiet, bx, by);
  wendeAenderungenAn(k, gebiet, bx, by);
  k.hintergrund = bildschirm(gebiet, bx, by).hintergrund;   // gemaltes Szenenbild statt Kacheln
  return k;
}

function kachelZeichen(s, z) {
  if (z < 0 || z >= ZEILEN || s < 0 || s >= SPALTEN) return null;
  return karte[z][s];
}
function setzeKachel(s, z, zeichen) { karte[z][s] = zeichen; }

// randOffen = true: Golda darf über den Rand laufen, wenn dort ein Nachbar-Bildschirm liegt
function istFest(px, py, randOffen) {
  if (px < 0 || py < 0 || px >= BREITE || py >= ZEILEN * KACHEL) {
    if (!randOffen) return true;
    const dx = px < 0 ? -1 : px >= BREITE ? 1 : 0;
    const dy = py < 0 ? -1 : py >= ZEILEN * KACHEL ? 1 : 0;
    return !bildschirm(ort.gebiet, ort.bx + dx, ort.by + dy);
  }
  const k = KACHELN[kachelZeichen(Math.floor(px / KACHEL), Math.floor(py / KACHEL))];
  return k ? k.fest : true;
}

// Passt ein Körper (box = Rand innerhalb der 16x16-Figur) an diese Stelle?
function passt(x, y, box, randOffen = false) {
  return (
    !istFest(x + box.l, y + box.o, randOffen) && !istFest(x + box.r, y + box.o, randOffen) &&
    !istFest(x + box.l, y + box.u, randOffen) && !istFest(x + box.r, y + box.u, randOffen)
  );
}

// =====================================================
//  SPIELZUSTAND
// =====================================================
const GOLDA_FUSS = { l: 3, r: 12, o: 8, u: 15 };    // stößt nur mit den Füßen an
const GEGNER_FUSS = { l: 2, r: 13, o: 8, u: 15 };

const RICHTUNG = {
  oben: { x: 0, y: -1, winkel: 0 },
  rechts: { x: 1, y: 0, winkel: Math.PI / 2 },
  unten: { x: 0, y: 1, winkel: Math.PI },
  links: { x: -1, y: 0, winkel: -Math.PI / 2 },
};

// modus: "titel" (Spielstand wählen), "name" (Namen eingeben), "spiel",
//        "scroll" (Bildschirmwechsel), "tuer" (durch eine Tür gehen), "vorbei" (Game Over)
let modus = "titel";
let golda, gegner, bomben, explosionen, puffs, sachen, bildZaehler = 0;
let figuren = [];   // Leute zum Ansprechen auf dem aktuellen Bildschirm

// =====================================================
//  SPEICHERN (im Browser des Geräts, 3 Spielstände)
// =====================================================
const SPEICHER_SCHLUESSEL = "legend-of-golda-spielstaende";

function ladeAlleStaende() {
  try {
    const liste = JSON.parse(localStorage.getItem(SPEICHER_SCHLUESSEL));
    if (Array.isArray(liste) && liste.length === 3) return liste;
  } catch (e) { /* kein Speicher verfügbar */ }
  return [null, null, null];
}
function schreibeAlleStaende() {
  try { localStorage.setItem(SPEICHER_SCHLUESSEL, JSON.stringify(staende)); } catch (e) { /* egal */ }
}

let staende = ladeAlleStaende();
let platz = 0;          // welcher der 3 Spielstände gerade gespielt wird
let spielstand = null;  // der gerade gespielte Spielstand

function neuerSpielstand(name) {
  return {
    name,
    herzen: 6, maxHerzen: 6,   // in halben Herzen: 6 = 3 volle Herzen
    taler: 0, bomben: 0,
    gadgets: [],               // gefundene Gadgets, z. B. "bomben"
    flags: {},                 // was schon passiert ist, z. B. intro: true
    auswahlB: null,            // welches Gadget auf dem B-Knopf liegt
    schluessel: 0,             // kleine Schlüssel im Dungeon
    zutaten: [],               // gefundene Stoffe für den großen Trank (kommt später)
    gesprengt: [],             // z. B. "insel:1:0:8:1" = Stein auf Insel-Bildschirm (1,0), Kachel (8,1)
    ort: { ...START },
  };
}

function speichern() {
  if (platz < 0 || !spielstand || !golda || (modus !== "spiel" && modus !== "vorbei")) return;
  spielstand.herzen = golda.herzen > 0 ? golda.herzen : golda.maxHerzen;
  spielstand.maxHerzen = golda.maxHerzen;
  spielstand.taler = golda.taler;
  spielstand.bomben = golda.bomben;
  if (golda.herzen > 0 && !bossKampf) {
    spielstand.ort = { gebiet: ort.gebiet, bx: ort.bx, by: ort.by, x: golda.x, y: golda.y, richtung: golda.richtung };
  }
  staende[platz] = spielstand;
  schreibeAlleStaende();
}
// Auch speichern, wenn das Spiel geschlossen oder weggewischt wird
window.addEventListener("pagehide", speichern);
document.addEventListener("visibilitychange", () => { if (document.hidden) speichern(); });

// Alte Spielstände (vor den mehreren Bildschirmen) umwandeln
function spielstandAnpassen(st) {
  if (!st.ort || !st.ort.gebiet) st.ort = { ...START, x: st.ort ? st.ort.x : START.x, y: st.ort ? st.ort.y : START.y };
  st.gesprengt = (st.gesprengt || []).map((e) => {
    const t = e.split(":");
    return t.length === 3 ? "insel:1:0:" + t[1] + ":" + t[2] : e;
  });
  st.zutaten = st.zutaten || [];
  if (!st.gadgets) st.gadgets = st.bomben > 0 ? ["bomben"] : [];
  if (!st.flags) st.flags = { intro: true };   // alte Spielstände überspringen die Anfangsszene
  if (st.auswahlB === undefined) st.auswahlB = st.gadgets[0] || null;
  if (!st.schluessel) st.schluessel = 0;
}

function neueGolda(st) {
  return {
    x: st.ort.x, y: st.ort.y,
    richtung: st.ort.richtung || "unten",
    schritt: 0, laeuft: false,
    herzen: st.herzen, maxHerzen: st.maxHerzen,
    taler: st.taler, bomben: st.bomben,
    schlag: 0,                      // > 0 während der Stock schwingt
    schutz: 60,                     // > 0 = kurz unverwundbar (blinkt)
    stoss: { x: 0, y: 0, zeit: 0 }, // Rückstoß nach einem Treffer
  };
}

// Anfangsszene nur anschauen (vom Startbildschirm aus) – es wird nichts gespeichert
let introNurAnsehen = false;
function introAnsehen() {
  platz = -1;
  spielstand = neuerSpielstand("GOLDA");
  golda = neueGolda(spielstand);
  betreteBildschirm(START.gebiet, START.bx, START.by);
  introNurAnsehen = true;
  modus = "spiel";
  starteFilm(starteIntro);
}

function spielStarten(nr) {
  platz = nr;
  spielstand = staende[nr];
  spielstandAnpassen(spielstand);
  const o = spielstand.ort;
  golda = neueGolda(spielstand);
  if (!bildschirm(o.gebiet, o.bx, o.by)) Object.assign(o, START);
  betreteBildschirm(o.gebiet, o.bx, o.by);
  if (!passt(golda.x, golda.y, GOLDA_FUSS)) {
    Object.assign(ort, { gebiet: START.gebiet, bx: START.bx, by: START.by });
    betreteBildschirm(START.gebiet, START.bx, START.by);
    golda.x = START.x; golda.y = START.y;
  }
  tuerGesperrt = true;
  modus = "spiel";
  speichern();
  if (!spielstand.flags.intro) starteFilm(starteIntro);
}

// Lädt einen Bildschirm: Karte, Gegner; alles Herumliegende verschwindet
function betreteBildschirm(gebiet, bx, by) {
  ort.gebiet = gebiet; ort.bx = bx; ort.by = by;
  karte = baueKarte(gebiet, bx, by);
  gegner = (bildschirm(gebiet, bx, by).gegner || []).map(erzeugeGegner).filter((g) => g);
  bomben = [];
  lachen = [];
  geschosse = [];
  explosionen = [];
  puffs = [];
  sachen = [];   // Herzen, Taler, Bomben zum Aufsammeln
  figuren = (bildschirm(gebiet, bx, by).figuren || [])
    .filter((f) => (!f.wenn || spielstand.flags[f.wenn]) && (!f.nichtWenn || !spielstand.flags[f.nichtWenn]))
    .map((f) => ({ ...f, x: f.s * KACHEL, y: f.z * KACHEL }));
  ladeGegenstaende();
  merkeBesuch();
  rollen = [];
  bosstorZu = false;
  bossKampf = false;
}

// =====================================================
//  EINGABE
// =====================================================
const gedrueckt = { oben: false, unten: false, links: false, rechts: false };
const TASTEN = {
  ArrowUp: "oben", KeyW: "oben",
  ArrowDown: "unten", KeyS: "unten",
  ArrowLeft: "links", KeyA: "links",
  ArrowRight: "rechts", KeyD: "rechts",
};
let knopfA = false, knopfB = false;   // werden einmal pro Druck ausgelöst
let tasteEnter = false;
let tasteStart = false;                // Menü öffnen (Touch-Knopf START oder Taste M)
const angetippt = { oben: false, unten: false, links: false, rechts: false }; // für Menüs
let getippt = [];                     // Buchstaben von der Tastatur (Namenseingabe)

window.addEventListener("keydown", (e) => {
  // Bei der Namenseingabe darf man auch einfach tippen
  if (modus === "name" && !e.ctrlKey && !e.metaKey) {
    if (/^[a-zäöüA-ZÄÖÜ]$/.test(e.key)) { getippt.push(e.key.toUpperCase()); e.preventDefault(); return; }
    if (e.key === "Backspace") { getippt.push("<"); e.preventDefault(); return; }
  }
  const r = TASTEN[e.code];
  if (r) {
    if (!e.repeat) angetippt[r] = true;
    gedrueckt[r] = true; e.preventDefault(); return;
  }
  if (e.repeat) return;
  if (e.code === "Space" || e.code === "KeyJ") { knopfA = true; e.preventDefault(); }
  if (e.code === "KeyK" || e.code === "KeyX") { knopfB = true; e.preventDefault(); }
  if (e.code === "Enter") { tasteEnter = true; e.preventDefault(); }
  if (e.code === "KeyM" && modus !== "name") { tasteStart = true; e.preventDefault(); }
});
window.addEventListener("keyup", (e) => {
  const r = TASTEN[e.code];
  if (r) { gedrueckt[r] = false; e.preventDefault(); }
});

// ---------- Touch ----------
if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
  document.body.classList.add("touch");
}
const kreuz = document.getElementById("steuerkreuz");
let kreuzFinger = null;
function kreuzAuswerten(e) {
  const r = kreuz.getBoundingClientRect();
  const dx = e.clientX - (r.left + r.width / 2);
  const dy = e.clientY - (r.top + r.height / 2);
  const tot = r.width * 0.12;
  const neu = { links: dx < -tot, rechts: dx > tot, oben: dy < -tot, unten: dy > tot };
  for (const k in neu) {
    if (neu[k] && !gedrueckt[k]) angetippt[k] = true;
    gedrueckt[k] = neu[k];
  }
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
kreuz.addEventListener("pointermove", (e) => { if (e.pointerId === kreuzFinger) kreuzAuswerten(e); });
kreuz.addEventListener("pointerup", kreuzLoslassen);
kreuz.addEventListener("pointercancel", kreuzLoslassen);

document.getElementById("knopf-a").addEventListener("pointerdown", (e) => { e.preventDefault(); knopfA = true; });
document.getElementById("knopf-b").addEventListener("pointerdown", (e) => { e.preventDefault(); knopfB = true; });
document.getElementById("knopf-start").addEventListener("pointerdown", (e) => { e.preventDefault(); tasteStart = true; });

// =====================================================
//  HILFSFUNKTIONEN
// =====================================================
function ueberlappen(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function koerper(f) {
  if (f.box) return { x: f.x + f.box.ox, y: f.y + f.box.oy, w: f.box.w, h: f.box.h };
  return { x: f.x + 3, y: f.y + 4, w: 10, h: 12 };
}

// Dreht einen Versatz (gedacht für "nach oben") in Goldas Blickrichtung
function drehe(ox, oy, richtung) {
  if (richtung === "oben") return { x: ox, y: oy };
  if (richtung === "rechts") return { x: -oy, y: ox };
  if (richtung === "unten") return { x: -ox, y: -oy };
  return { x: oy, y: -ox };
}

// Schwert: erst schräg (Ausholen), dann gerade
const SCHLAG_DAUER = 18;
function schwertTeil() {
  const t = SCHLAG_DAUER - golda.schlag;
  if (t < 6) return { bild: "schwertSchraeg", ox: 10, oy: -10 };
  return { bild: "schwertGerade", ox: 0, oy: -14 };
}
function schwertTrefferfeld() {
  const teil = schwertTeil();
  const v = drehe(teil.ox, teil.oy, golda.richtung);
  const cx = golda.x + 8 + v.x, cy = golda.y + 8 + v.y;
  return { x: cx - 6, y: cy - 6, w: 12, h: 12 };
}

function puffAn(x, y) { puffs.push({ x, y, zeit: 16 }); }

// Zufällig etwas fallen lassen
function hatGadget(name) { return !!spielstand && spielstand.gadgets.includes(name); }

function vielleichtBeute(x, y, chance) {
  const w = Math.random();
  if (w < chance * 0.45) sachen.push({ art: "herz", x: x + 4, y: y + 4, zeit: 480 });
  else if (w < chance * 0.9) sachen.push({ art: "taler", x: x + 4, y: y + 4, zeit: 480 });
  else if (w < chance && hatGadget("bomben")) sachen.push({ art: "bombe", x: x + 4, y: y + 4, zeit: 480 });
}

function goldaGetroffen(schaden, vonX, vonY) {
  if (golda.schutz > 0 || modus !== "spiel") return;
  golda.herzen = Math.max(0, golda.herzen - schaden);
  golda.schutz = 60;
  golda.schlag = 0;
  const dx = golda.x - vonX, dy = golda.y - vonY;
  const len = Math.hypot(dx, dy) || 1;
  golda.stoss = { x: (dx / len) * 2, y: (dy / len) * 2, zeit: 10 };
  if (golda.herzen === 0) { modus = "vorbei"; setzeNeustart(); speichern(); }
}

// =====================================================
//  SPIEL-LOGIK (60 Mal pro Sekunde)
// =====================================================
function aktualisieren() {
  bildZaehler++;

  if (modus === "film") aktualisiereFilm();
  else if (modus === "titel") aktualisiereTitel();
  else if (modus === "name") aktualisiereNamensEingabe();
  else if (modus === "vorbei") {
    // Weiter vom letzten Speicherpunkt, mit vollen Herzen
    if (knopfA || tasteEnter) {
      staende[platz].herzen = staende[platz].maxHerzen;
      spielStarten(platz);
    }
  } else if (modus === "scroll") aktualisiereScroll();
  else if (modus === "tuer") aktualisiereTuer();
  else if (modus === "rutsche") aktualisiereRutsche();
  else if (modus === "text") aktualisiereText();
  else if (modus === "menue") aktualisiereMenue();
  else if (modus === "karte") aktualisiereWeltkarte();
  else if (modus === "szene") aktualisiereSzene();
  else aktualisiereSpiel();

  knopfA = knopfB = tasteEnter = tasteStart = false;
  for (const k in angetippt) angetippt[k] = false;
  getippt = [];
}

// ---------- Startbildschirm: Spielstand wählen ----------
let auswahl = 0;
let loeschFrage = false;

function aktualisiereTitel() {
  if (loeschFrage) {
    if (knopfA || tasteEnter) { staende[auswahl] = null; schreibeAlleStaende(); loeschFrage = false; }
    else if (knopfB) loeschFrage = false;
    return;
  }
  if (angetippt.oben) auswahl = (auswahl + 3) % 4;
  if (angetippt.unten) auswahl = (auswahl + 1) % 4;
  if (knopfA || tasteEnter) {
    if (auswahl === 3) introAnsehen();
    else if (staende[auswahl]) spielStarten(auswahl);
    else { eingabeName = ""; rasterPos = 0; modus = "name"; }
  } else if (knopfB && auswahl < 3 && staende[auswahl]) {
    loeschFrage = true;
  }
}

// ---------- Namenseingabe ----------
const ZEICHEN = "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ".split("").concat(["<", "OK"]);
const RASTER_SPALTEN = 8;
const NAME_MAX = 8;
let eingabeName = "";
let rasterPos = 0;

function nameFertig() {
  if (eingabeName.length === 0) return;
  staende[auswahl] = neuerSpielstand(eingabeName);
  schreibeAlleStaende();
  spielStarten(auswahl);
}

function aktualisiereNamensEingabe() {
  for (const b of getippt) {
    if (b === "<") eingabeName = eingabeName.slice(0, -1);
    else if (eingabeName.length < NAME_MAX) eingabeName += b;
  }
  if (tasteEnter) { nameFertig(); return; }

  let s = rasterPos % RASTER_SPALTEN, z = Math.floor(rasterPos / RASTER_SPALTEN);
  const zeilen = Math.ceil(ZEICHEN.length / RASTER_SPALTEN);
  if (angetippt.links) s = (s + RASTER_SPALTEN - 1) % RASTER_SPALTEN;
  if (angetippt.rechts) s = (s + 1) % RASTER_SPALTEN;
  if (angetippt.oben) z = (z + zeilen - 1) % zeilen;
  if (angetippt.unten) z = (z + 1) % zeilen;
  rasterPos = Math.min(z * RASTER_SPALTEN + s, ZEICHEN.length - 1);

  if (knopfA) {
    const zeichen = ZEICHEN[rasterPos];
    if (zeichen === "OK") nameFertig();
    else if (zeichen === "<") eingabeName = eingabeName.slice(0, -1);
    else if (eingabeName.length < NAME_MAX) eingabeName += zeichen;
  } else if (knopfB) {
    if (eingabeName.length > 0) eingabeName = eingabeName.slice(0, -1);
    else modus = "titel";
  }
}

// =====================================================
//  TEXTFELDER (Dialoge)
// =====================================================
const ZEICHEN_PRO_ZEILE = 24;
let dialog = null;   // { seiten: [{wer, zeilen}], seite, sichtbar, zurueck, danach }

// Bricht einen Text in Zeilen mit höchstens 24 Zeichen um
function umbrechen(text) {
  const zeilen = [];
  let zeile = "";
  for (const wort of text.split(" ")) {
    if (!wort) continue;
    if ((zeile + " " + wort).trim().length <= ZEICHEN_PRO_ZEILE) {
      zeile = (zeile + " " + wort).trim();
    } else {
      if (zeile) zeilen.push(zeile);
      zeile = wort;
      while (zeile.length > ZEICHEN_PRO_ZEILE) {
        zeilen.push(zeile.slice(0, ZEICHEN_PRO_ZEILE));
        zeile = zeile.slice(ZEICHEN_PRO_ZEILE);
      }
    }
  }
  if (zeile) zeilen.push(zeile);
  return zeilen;
}

// liste: Sprechblasen wie "GOLDIE: Hallo!"; danach: Funktion, die am Ende ausgeführt wird
function zeigeText(liste, danach) {
  const seiten = [];
  for (const eintrag of liste) {
    let wer = "", text = eintrag;
    const m = eintrag.match(/^([A-ZÄÖÜ][A-ZÄÖÜa-zäöüß. ]{0,14}):\s+(.*)$/);
    if (m) { wer = m[1]; text = m[2]; }
    const zeilen = umbrechen(text.toUpperCase());   // Großbuchstaben wie früher (ß wird zu SS)
    for (let i = 0; i < zeilen.length; i += 2) seiten.push({ wer, zeilen: zeilen.slice(i, i + 2) });
  }
  // Läuft schon ein Text? Dann hinten anhängen statt ihn zu ersetzen
  if (dialog) {
    dialog.seiten.push(...seiten);
    const vorher = dialog.danach;
    dialog.danach = () => { if (vorher) vorher(); if (danach) danach(); };
    return;
  }
  dialog = { seiten, seite: 0, sichtbar: 0, zurueck: modus, danach };
  modus = "text";
}

function aktualisiereText() {
  const seite = dialog.seiten[dialog.seite];
  const laenge = seite.zeilen.join("").length;
  if (dialog.sichtbar < laenge) dialog.sichtbar += 1;
  if (knopfA || knopfB || tasteEnter) {
    if (dialog.sichtbar < laenge) { dialog.sichtbar = laenge; return; }
    dialog.seite++;
    dialog.sichtbar = 0;
    if (dialog.seite >= dialog.seiten.length) {
      const fertig = dialog;
      dialog = null;
      modus = fertig.zurueck;
      if (fertig.danach) fertig.danach();
    }
  }
}

function zeichneTextfeld() {
  const seite = dialog.seiten[dialog.seite];
  const oben = golda && golda.y > 60;          // Textfeld nicht über Golda legen
  const y = oben ? 4 : ZEILEN * KACHEL - 42;
  ctx.fillStyle = FARBEN[3];
  ctx.fillRect(3, y, 154, 38);
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(5, y + 2, 150, 34);
  let ty = y + 8;
  if (seite.wer) {
    zeichneText(seite.wer, 9, y + 5, 2);
    ty = y + 15;
  }
  let rest = dialog.sichtbar;
  seite.zeilen.forEach((z, i) => {
    zeichneText(z.slice(0, Math.max(0, rest)), 9, ty + i * 10, 3);
    rest -= z.length;
  });
  // kleiner Pfeil: weiter mit A
  if (rest >= 0 && Math.floor(bildZaehler / 20) % 2 === 0) {
    ctx.fillStyle = FARBEN[3];
    ctx.fillRect(149, y + 32, 5, 1);
    ctx.fillRect(150, y + 33, 3, 1);
    ctx.fillRect(151, y + 34, 1, 1);
  }
}

// =====================================================
//  ANSPRECHEN (A drücken vor einer Figur oder einem Ding)
// =====================================================
function versucheSprechen() {
  const r = RICHTUNG[golda.richtung];
  const px = golda.x + 8 + r.x * 12, py = golda.y + 11 + r.y * 12;
  const vorne = { x: golda.x + 3 + r.x * 12, y: golda.y + 6 + r.y * 12, w: 10, h: 10 };
  for (const f of figuren) {
    if (ueberlappen(vorne, { x: f.x + 1, y: f.y + 1, w: 14, h: 15 })) { sprich(f.id); return true; }
  }
  const k = KACHELN[kachelZeichen(Math.floor(px / KACHEL), Math.floor(py / KACHEL))];
  if (k && k.sprich) { sprich(k.sprich); return true; }
  return false;
}

function sprich(id) {
  const flags = spielstand.flags;
  golda.laeuft = false;
  if (sprichDungeon(id)) return;
  if (id === "goldie") {
    zeigeText(flags.goldie ? TEXTE.goldie.danach : TEXTE.goldie.erstes);
    flags.goldie = true;
  } else if (id === "erle") {
    if (!flags.erle) {
      zeigeText(TEXTE.erle.erstes, () => {
        if (!hatGadget("bomben")) spielstand.gadgets.push("bomben");
        golda.bomben = Math.max(golda.bomben, 10);
        flags.erle = true;
        speichern();
        zeigeText(TEXTE.erle.bomben);
      });
    } else zeigeText(TEXTE.erle.danach);
  } else if (id === "bett") {
    speichern();
    zeigeText(TEXTE.bett);
  } else if (id === "kaffee") {
    golda.herzen = golda.maxHerzen;
    speichern();
    zeigeText(TEXTE.kaffee);
  } else if (TEXTE[id]) {
    zeigeText(TEXTE[id]);
  }
}

// Figuren sind fest – Golda läuft nicht durch sie hindurch
function goldaPasst(x, y) {
  if (!passt(x, y, GOLDA_FUSS, true)) return false;
  const fuss = { x: x + GOLDA_FUSS.l, y: y + GOLDA_FUSS.o, w: GOLDA_FUSS.r - GOLDA_FUSS.l + 1, h: GOLDA_FUSS.u - GOLDA_FUSS.o + 1 };
  return !figuren.some((f) => ueberlappen(fuss, { x: f.x + 2, y: f.y + 6, w: 12, h: 10 }));
}

function zeichneFiguren() {
  for (const f of figuren) {
    let bild = f.bild, spiegeln = f.spiegeln, y = f.y;
    if (f.laeuft) {
      // Dana rennt: seitlich mit zwei Laufbildern, nach oben/unten mit Wippen
      if (f.richtung === "oben" || f.richtung === "unten") {
        bild = f.richtung === "oben" ? "dana_hinten" : "dana_vorne";
        y -= Math.floor(bildZaehler / 6) % 2;
        spiegeln = false;
      } else {
        bild = Math.floor(bildZaehler / 6) % 2 === 0 ? "dana_lauf1" : "dana_lauf2";
        spiegeln = f.richtung === "links";
      }
    } else if (f.laeuft && f.art) {
      // andere Figuren (z. B. die Republik-Ratte) laufen mit ihren Gegnerbildern
      bild = f.art + "_" + f.richtung;
      y -= Math.floor(bildZaehler / 5) % 2;
    }
    zeichneFigur(FERTIG[bild], f.x, y, spiegeln);
  }
}

// =====================================================
//  ZWISCHENSZENEN
//  Eine Szene ist eine Liste von Schritten, die nacheinander passieren.
// =====================================================
let szene = null;   // { schritte, nr, uhr }
let beben = 0;      // > 0: Bildschirm wackelt

function starteSzene(schritte) {
  szene = { schritte, nr: 0, uhr: 0, gestartet: false };
  modus = "szene";
}

function naechsterSchritt() { szene.nr++; szene.uhr = 0; szene.gestartet = false; }

function aktualisiereSzene() {
  if (beben > 0) beben--;
  if (golda && golda.sprung > 0) golda.sprung--;
  for (const p of puffs) p.zeit--;
  puffs = puffs.filter((p) => p.zeit > 0);
  if (szene.nr >= szene.schritte.length) {
    szene = null;
    if (introNurAnsehen) { introNurAnsehen = false; spielstand = null; modus = "titel"; return; }
    modus = "spiel";
    speichern();
    return;
  }
  const s = szene.schritte[szene.nr];
  const erstesMal = !szene.gestartet;
  szene.gestartet = true;
  szene.uhr++;

  if (s.art === "warte") {
    if (szene.uhr >= s.zeit) naechsterSchritt();
  } else if (s.art === "text") {
    if (erstesMal) zeigeText(s.texte, naechsterSchritt);
  } else if (s.art === "beben") {
    if (erstesMal) beben = s.zeit;
    if (szene.uhr >= s.zeit) naechsterSchritt();
  } else if (s.art === "tu") {
    s.was();
    naechsterSchritt();
  } else if (s.art === "laufe") {
    // Figur läuft zu einem Ziel (in Pixeln)
    const f = figuren.find((x) => x.id === s.wer);
    if (!f) { naechsterSchritt(); return; }
    f.laeuft = true;
    const dx = s.x - f.x, dy = s.y - f.y;
    f.richtung = dy < 0 ? "oben" : dy > 0 ? "unten" : dx < 0 ? "links" : "rechts";
    f.x += Math.sign(dx) * Math.min(Math.abs(dx), s.tempo);
    f.y += Math.sign(dy) * Math.min(Math.abs(dy), s.tempo);
    if (f.x === s.x && f.y === s.y) {
      f.laeuft = false;
      if (s.weg) figuren = figuren.filter((x) => x !== f);
      naechsterSchritt();
    }
  }
}

// ---------- Die Anfangsszene am Strand ----------
function dana() { return figuren.find((f) => f.id === "dana") || {}; }

function starteIntro() {
  golda.x = 3 * KACHEL; golda.y = 2 * KACHEL; golda.richtung = "rechts"; golda.schutz = 0;
  gegner = [];
  figuren = [{ id: "dana", bild: "dana_links", x: 5 * KACHEL, y: 2 * KACHEL }];
  starteSzene([
    { art: "warte", zeit: 40 },
    { art: "text", texte: TEXTE.intro.anfang },
    { art: "warte", zeit: 20 },
    { art: "tu", was: () => { golda.pose = "golda_schreck"; dana().bild = "dana_bellt_hoch"; dana().spiegeln = true; } },
    { art: "beben", zeit: 70 },
    { art: "tu", was: () => { golda.pose = "golda_schaut"; dana().bild = "dana_alarm"; } },
    { art: "text", texte: TEXTE.intro.nachBeben },
    { art: "tu", was: () => {
      // Matschlinge tauchen mit einem Puff auf
      gegner = (aktuellerBildschirm().gegner || []).map(erzeugeGegner).filter((g) => g);
      for (const g of gegner) puffAn(g.x, g.y);
      golda.pose = "golda_duckt"; dana().bild = "dana_bellt";
    } },
    { art: "warte", zeit: 30 },
    { art: "text", texte: TEXTE.intro.nachMatsch },
    { art: "tu", was: () => { golda.pose = null; dana().bild = "dana_links"; dana().spiegeln = false; } },
    { art: "laufe", wer: "dana", x: 5 * KACHEL, y: 1 * KACHEL, tempo: 2 },
    { art: "laufe", wer: "dana", x: 5 * KACHEL, y: -2 * KACHEL, tempo: 2, weg: true },
    { art: "tu", was: () => { golda.richtung = "oben"; } },
    { art: "text", texte: TEXTE.intro.ende },
    { art: "tu", was: () => { spielstand.flags.intro = true; } },
  ]);
}

// ---------- Das eigentliche Spiel ----------
let speicherUhr = 0;

function aktualisiereSpiel() {
  if (tasteEnter || tasteStart) { oeffneMenue(); return; }
  aktualisiereGolda();
  if (modus !== "spiel") return;
  if (beben > 0) beben--;
  aktualisiereBomben();
  aktualisiereGegner();
  aktualisiereSachen();
  aktualisiereGegenstaende();
  pruefeBosstor();
  pruefeRepublik();
  aktualisiereWald();
  aktualisiereLachen();
  aktualisiereGeschosse();

  for (const p of puffs) p.zeit--;
  puffs = puffs.filter((p) => p.zeit > 0);
  for (const e of explosionen) e.zeit--;
  explosionen = explosionen.filter((e) => e.zeit > 0);

  // Alle 5 Sekunden automatisch speichern
  if (++speicherUhr >= 300) { speicherUhr = 0; speichern(); }
}

function aktualisiereGolda() {
  if (golda.schutz > 0) golda.schutz--;

  // Rückstoß nach einem Treffer
  if (golda.stoss.zeit > 0) {
    golda.stoss.zeit--;
    const nx = Math.round(golda.x + golda.stoss.x), ny = Math.round(golda.y + golda.stoss.y);
    if (passt(nx, golda.y, GOLDA_FUSS)) golda.x = nx;
    if (passt(golda.x, ny, GOLDA_FUSS)) golda.y = ny;
    return;
  }

  // A = jemanden ansprechen – oder mit dem Stock zuschlagen
  if (knopfA && golda.schlag === 0) {
    if (versucheSprechen()) return;
    golda.schlag = SCHLAG_DAUER;
  }

  // B = ausgewähltes Gadget benutzen (Bomben, Pömpel, Öl ...)
  if (knopfB && golda.schlag === 0) benutzeB();
  if (modus !== "spiel") return;

  // Auf Öl oder Schleim rutscht Golda weiter
  if (goldaRutscht()) { pruefeTuer(); pruefeRand(); return; }

  // Während des Schwerthiebs bleibt Golda stehen
  if (golda.schlag > 0) {
    golda.schlag--;
    schwertTrifft();
    golda.laeuft = false;
    return;
  }
  // Golda stemmt gerade den Hebel
  if (golda.hebel > 0) { golda.laeuft = false; return; }

  let dx = 0, dy = 0;
  if (gedrueckt.links) dx -= TEMPO;
  if (gedrueckt.rechts) dx += TEMPO;
  if (gedrueckt.oben) dy -= TEMPO;
  if (gedrueckt.unten) dy += TEMPO;

  if ((dx !== 0 || dy !== 0) && !gedrueckt[golda.richtung]) {
    if (dy < 0) golda.richtung = "oben";
    else if (dy > 0) golda.richtung = "unten";
    else if (dx < 0) golda.richtung = "links";
    else golda.richtung = "rechts";
  }

  if (goldaGebremst()) { dx = 0; dy = 0; }   // Sporenwolke macht langsam
  const vorher = { x: golda.x, y: golda.y };
  bewegeGolda(dx, dy);
  if (golda.x === vorher.x && golda.y === vorher.y) pruefeSchieben(dx, dy);
  else golda.schieben = 0;
  pruefeRutschen(dx, dy);

  golda.laeuft = dx !== 0 || dy !== 0;
  golda.schritt = golda.laeuft ? golda.schritt + 1 : 0;

  pruefeTuer();
  pruefeRand();
}

function bewegeGolda(dx, dy) {
  if (dx !== 0) {
    if (goldaPasst(golda.x + dx, golda.y)) golda.x += dx;
    else if (dy === 0) rutsche("y", dx, 0);
  }
  if (dy !== 0) {
    if (goldaPasst(golda.x, golda.y + dy)) golda.y += dy;
    else if (dx === 0) rutsche("x", 0, dy);
  }
}

// Um Ecken herumrutschen (wie im Original): Ist der Weg knapp daneben frei,
// schiebt sich Golda von selbst dorthin – so trifft man Türen leichter.
function rutsche(achse, dx, dy) {
  for (let off = 1; off <= 6; off++) {
    for (const v of [off, -off]) {
      const nx = golda.x + (achse === "x" ? v : 0);
      const ny = golda.y + (achse === "y" ? v : 0);
      if (goldaPasst(nx + dx, ny + dy)) {
        const sx = achse === "x" ? Math.sign(v) : 0;
        const sy = achse === "y" ? Math.sign(v) : 0;
        if (goldaPasst(golda.x + sx, golda.y + sy)) { golda.x += sx; golda.y += sy; }
        return;
      }
    }
  }
}

// ---------- Bildschirmwechsel am Rand (mit Scrollen) ----------
let scroll = null;

function pruefeRand() {
  let rx = 0, ry = 0;
  if (golda.x + GOLDA_FUSS.l < 0) rx = -1;
  else if (golda.x + GOLDA_FUSS.r >= BREITE) rx = 1;
  else if (golda.y + GOLDA_FUSS.o < 0) ry = -1;
  else if (golda.y + GOLDA_FUSS.u >= ZEILEN * KACHEL) ry = 1;
  if (!rx && !ry) return;
  if (zielFrei(rx, ry)) starteScroll(rx, ry);
  else {
    // zurückschieben, als wäre dort eine Wand
    golda.x = Math.max(-GOLDA_FUSS.l, Math.min(BREITE - 1 - GOLDA_FUSS.r, golda.x));
    golda.y = Math.max(-GOLDA_FUSS.o, Math.min(ZEILEN * KACHEL - 1 - GOLDA_FUSS.u, golda.y));
  }
}

// Ist dort, wo Golda im Nachbarbildschirm ankommt, Platz?
function zielFrei(rx, ry) {
  const nk = baueKarte(ort.gebiet, ort.bx + rx, ort.by + ry);
  const zx = rx === -1 ? BREITE - 16 : rx === 1 ? 0 : golda.x;
  const zy = ry === -1 ? ZEILEN * KACHEL - 18 : ry === 1 ? -6 : golda.y;
  const punkte = [[GOLDA_FUSS.l, GOLDA_FUSS.o], [GOLDA_FUSS.r, GOLDA_FUSS.o], [GOLDA_FUSS.l, GOLDA_FUSS.u], [GOLDA_FUSS.r, GOLDA_FUSS.u]];
  return punkte.every(([ox, oy]) => {
    const px = zx + ox, py = zy + oy;
    if (px < 0 || py < 0 || px >= BREITE || py >= ZEILEN * KACHEL) return true;
    const k = KACHELN[nk[Math.floor(py / KACHEL)][Math.floor(px / KACHEL)]];
    return k && !k.fest;
  });
}

function starteScroll(rx, ry) {
  scroll = {
    rx, ry, t: 0,
    dauer: rx ? 40 : 32,
    alteKarte: karte,
    startX: golda.x, startY: golda.y,
    zielX: rx === -1 ? BREITE - 16 : rx === 1 ? 0 : golda.x,
    zielY: ry === -1 ? ZEILEN * KACHEL - 18 : ry === 1 ? -6 : golda.y,
  };
  betreteBildschirm(ort.gebiet, ort.bx + rx, ort.by + ry);
  gegner = [];          // Gegner erscheinen erst, wenn das Scrollen fertig ist
  golda.schlag = 0;
  modus = "scroll";
}

function aktualisiereScroll() {
  scroll.t++;
  golda.laeuft = true;
  golda.schritt++;
  if (scroll.t >= scroll.dauer) {
    golda.x = scroll.zielX;
    golda.y = scroll.zielY;
    betreteBildschirm(ort.gebiet, ort.bx, ort.by);
    scroll = null;
    modus = "spiel";
    speichern();
  }
}

// ---------- Türen, Höhleneingänge, Treppen ----------
let tuerGesperrt = false;   // erst wieder auslösen, wenn Golda von der Tür heruntergegangen ist
let tuerWechsel = null;

function pruefeTuer() {
  const s = Math.floor((golda.x + 8) / KACHEL), z = Math.floor((golda.y + 12) / KACHEL);
  const k = KACHELN[kachelZeichen(s, z)];
  if (!k || !k.tuer) { tuerGesperrt = false; return; }
  if (tuerGesperrt) return;
  const ziel = (aktuellerBildschirm().tueren || {})[s + "," + z];
  if (!ziel) return;
  if (ladenTuerSperre()) return;   // mit unbezahlter Ware aus Bandreas Bazar?
  golda.schlag = 0;
  if (ziel.rutsche) { starteRutsche(ziel); return; }
  tuerWechsel = { ziel, t: 0 };
  modus = "tuer";
}

function aktualisiereTuer() {
  tuerWechsel.t++;
  if (tuerWechsel.t === 20) {           // Bildschirm ist ganz hell: jetzt umziehen
    const z = tuerWechsel.ziel;
    betreteBildschirm(z.gebiet, z.bx, z.by);
    golda.x = z.x;
    golda.y = z.y;
    golda.richtung = z.y > ZEILEN * KACHEL / 2 ? "oben" : "unten";
    golda.laeuft = false;
    tuerGesperrt = true;
  }
  if (tuerWechsel.t >= 40) {
    tuerWechsel = null;
    modus = "spiel";
    speichern();
  }
}

function schwertTrifft() {
  const feld = schwertTrefferfeld();
  const r = RICHTUNG[golda.richtung];

  // Gegner
  for (const g of gegner) {
    if (ueberlappen(feld, koerper(g))) gegnerGetroffen(g, 1, r.x, r.y);
  }

  // Büsche abschneiden
  const ecken = [
    [feld.x + 2, feld.y + 2], [feld.x + feld.w - 2, feld.y + 2],
    [feld.x + 2, feld.y + feld.h - 2], [feld.x + feld.w - 2, feld.y + feld.h - 2],
  ];
  for (const [px, py] of ecken) {
    const s = Math.floor(px / KACHEL), z = Math.floor(py / KACHEL);
    const k = KACHELN[kachelZeichen(s, z)];
    if (k && k.schneidbar) {
      setzeKachel(s, z, ".");
      puffAn(s * KACHEL, z * KACHEL);
      vielleichtBeute(s * KACHEL, z * KACHEL, 0.35);
    }
    if (k && k.schlagbar) schlagGegenKachel(s, z, k);
  }
}

function aktualisiereBomben() {
  for (const b of bomben) {
    b.zuender--;
    if (b.zuender <= 0) explodiere(b.x + 8, b.y + 8);
  }
  bomben = bomben.filter((b) => b.zuender > 0);
}

function explodiere(cx, cy) {
  explosionen.push({ x: cx - 16, y: cy - 16, zeit: 24 });
  const RADIUS = 24;

  for (const g of gegner) {
    if (Math.hypot(g.x + 8 - cx, g.y + 8 - cy) < RADIUS) {
      const len = Math.hypot(g.x + 8 - cx, g.y + 8 - cy) || 1;
      g.schutz = 0;
      gegnerGetroffen(g, 2, (g.x + 8 - cx) / len, (g.y + 8 - cy) / len);
    }
  }
  if (Math.hypot(golda.x + 8 - cx, golda.y + 8 - cy) < RADIUS) {
    goldaGetroffen(2, cx - 8, cy - 8);
  }

  // Rissige Steine sprengen, Büsche wegfegen
  for (let z = 0; z < ZEILEN; z++) {
    for (let s = 0; s < SPALTEN; s++) {
      const k = KACHELN[kachelZeichen(s, z)];
      if (!k) continue;
      const d = Math.hypot(s * KACHEL + 8 - cx, z * KACHEL + 8 - cy);
      if (d > RADIUS + 4) continue;
      if (k.sprengbar) {
        setzeKachel(s, z, bodenNachSprengen(ort.gebiet));
        spielstand.gesprengt.push(ortSchluessel(s, z));
        speichern();
        // Belohnung: ein kleiner Schatz!
        for (let i = 0; i < 3; i++) {
          sachen.push({ art: "taler", x: s * KACHEL + 4 + (i - 1) * 6, y: z * KACHEL + 4, zeit: 600 });
        }
      } else if (k.schneidbar) {
        setzeKachel(s, z, ".");
        puffAn(s * KACHEL, z * KACHEL);
      }
    }
  }
}

function aktualisiereSachen() {
  const k = koerper(golda);
  for (const s of sachen) {
    s.zeit--;
    if (ueberlappen(k, { x: s.x, y: s.y, w: 8, h: 8 })) {
      if (s.art === "herz") golda.herzen = Math.min(golda.maxHerzen, golda.herzen + 2);
      if (s.art === "taler") golda.taler = Math.min(999, golda.taler + 1);
      if (s.art === "bombe") golda.bomben = Math.min(30, golda.bomben + 3);
      s.zeit = 0;
    }
  }
  sachen = sachen.filter((s) => s.zeit > 0);
}

// =====================================================
//  ZEICHNEN
// =====================================================
// Was unter Steinen liegt: im Dungeon Steinboden, am Strand Sand, sonst Gras
function untergrundFuer(kachel, k, s, z) {
  if (kachel.untergrund !== "auto") return kachel.untergrund;
  if (GEBIETE[ort.gebiet].art === "dungeon") return (GEBIETS_BILDER[ort.gebiet] || {}).d || "dboden";
  const nachbarn = [[s - 1, z], [s + 1, z], [s, z - 1], [s, z + 1]];
  for (const [ns, nz] of nachbarn) {
    if (k[nz] && k[nz][ns] === "S") return "sand";
  }
  return "gras";
}

function zeichneKarte(k = karte, ox = 0, oy = 0) {
  if (k.hintergrund) { zeichneHintergrund(k, ox, oy); return; }
  const wasserBild = Math.floor(bildZaehler / 40) % 2 === 0 ? "wasser1" : "wasser2";
  for (let z = 0; z < ZEILEN; z++) {
    for (let s = 0; s < SPALTEN; s++) {
      const kachel = KACHELN[k[z][s]];
      const x = s * KACHEL + ox, y = z * KACHEL + oy;
      if (x <= -KACHEL || x >= BREITE || y <= -KACHEL || y >= ZEILEN * KACHEL) continue;
      if (kachel.untergrund) ctx.drawImage(FERTIG[bodenSkin(untergrundFuer(kachel, k, s, z))], x, y);
      const name = bildFuerKachel(kachel, k, s, z, wasserBild);
      const b = FERTIG[name];
      // große Bilder (z. B. Wachen) ragen nach oben aus der Kachel
      ctx.drawImage(b, x - Math.round((b.width - 16) / 2), y - (b.height - 16));
    }
  }
}

function zeichneGolda(gx = golda.x, gy = golda.y) {
  // besondere Pose (z. B. im Intro: erschrocken, schaut hoch, duckt sich)
  if (golda.pose) { zeichneFigur(FERTIG[golda.pose], gx, gy, golda.richtung === "links"); return; }
  if (golda.sprung > 0) gy -= Math.round(Math.sin(golda.sprung / 30 * Math.PI) * 22);   // springt aus dem Gully
  // Blinkt, wenn sie gerade getroffen wurde
  if (modus === "spiel" && golda.schutz > 0 && Math.floor(golda.schutz / 3) % 2 === 0) return;

  const phase = Math.floor(golda.schritt / 8) % 4;
  const lauf = golda.laeuft && (phase === 1 || phase === 3);
  const anderesBein = phase === 3;

  let name, spiegeln = false;
  if (golda.richtung === "unten") {
    name = lauf ? "goldaUntenLauf" : "goldaUnten";
    spiegeln = lauf && anderesBein;
  } else if (golda.richtung === "oben") {
    name = lauf ? "goldaObenLauf" : "goldaOben";
    spiegeln = lauf && anderesBein;
  } else {
    name = lauf ? "goldaSeiteLauf" : "goldaSeite";
    spiegeln = golda.richtung === "links";
  }
  zeichneFigur(FERTIG[name], gx, gy, spiegeln);
}

// Größere Figuren (z. B. 20 x 26) stehen mit den Füßen unten im 16x16-Feld
function zeichneFigur(bild, x, y, spiegeln) {
  x = Math.round(x) - Math.round((bild.width - 16) / 2);
  y = Math.round(y) - (bild.height - 16);
  if (spiegeln) {
    ctx.save();
    ctx.translate(x + bild.width, y);
    ctx.scale(-1, 1);
    ctx.drawImage(bild, 0, 0);
    ctx.restore();
  } else {
    ctx.drawImage(bild, x, y);
  }
}

function zeichneSchwert() {
  if (golda.schlag <= 0) return;
  const teil = schwertTeil();
  ctx.save();
  ctx.translate(golda.x + 8, golda.y + 8);
  ctx.rotate(RICHTUNG[golda.richtung].winkel);
  ctx.drawImage(FERTIG[teil.bild], teil.ox - 8, teil.oy - 8);
  ctx.restore();
}

function zeichneBomben() {
  for (const b of bomben) {
    // kurz vor der Explosion blinkt die Bombe schneller
    const takt = b.zuender < 30 ? 3 : 8;
    if (Math.floor(b.zuender / takt) % 2 === 0 || b.zuender > 60) {
      ctx.drawImage(FERTIG.bombe, Math.round(b.x), Math.round(b.y));
    }
  }
}

function zeichneEffekte() {
  for (const e of explosionen) {
    const bild = Math.floor(e.zeit / 4) % 2 === 0 ? "explosion1" : "explosion2";
    ctx.drawImage(FERTIG[bild], Math.round(e.x), Math.round(e.y));
  }
  for (const p of puffs) ctx.drawImage(FERTIG.puff, p.x, p.y);
}

function zeichneSachen() {
  for (const s of sachen) {
    if (s.zeit < 120 && Math.floor(s.zeit / 4) % 2 === 0) continue; // blinkt vor dem Verschwinden
    const bild = s.art === "herz" ? "herz" : s.art === "taler" ? "taler" : "iconBombe";
    ctx.drawImage(FERTIG[bild], Math.round(s.x), Math.round(s.y));
  }
}

function zahl(n, stellen) { return String(n).padStart(stellen, "0"); }

function zeichneLeiste() {
  const y0 = ZEILEN * KACHEL;
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(0, y0, BREITE, 16);
  ctx.fillStyle = FARBEN[3];
  ctx.fillRect(0, y0, BREITE, 1);

  // B: Bomben
  zeichneText("B", 2, y0 + 5);
  zeichneBSlot(y0);
  zeichneSchluessel(y0);

  // A: Schwert
  zeichneText("A", 36, y0 + 5);
  ctx.drawImage(FERTIG.iconSchwert, 43, y0 + 4);

  // Taler
  ctx.drawImage(FERTIG.taler, 62, y0 + 4);
  zeichneText(zahl(golda.taler, 3), 72, y0 + 5);

  // Herzen (rechtsbündig)
  const anzahl = golda.maxHerzen / 2;
  const start = BREITE - 2 - anzahl * 9;
  for (let i = 0; i < anzahl; i++) {
    const rest = golda.herzen - i * 2;
    const bild = rest >= 2 ? "herz" : rest === 1 ? "herzHalb" : "herzLeer";
    ctx.drawImage(FERTIG[bild], start + i * 9, y0 + 5);
  }
}

// ---------- Startbildschirm ----------
function zeichneTitel() {
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(0, 0, BREITE, HOEHE);
  zeichneTextMitte("THE LEGEND OF", 6, 2);
  zeichneTextMitte("GOLDA", 16, 3, 2);
  const tb = FERTIG.goldaUnten, th = 34, tw = Math.round(tb.width * th / tb.height);
  ctx.drawImage(tb, 80 - Math.round(tw / 2), 30, tw, th);

  for (let i = 0; i < 3; i++) {
    const y = 66 + i * 16;
    const st = staende[i];
    ctx.fillStyle = FARBEN[i === auswahl ? 3 : 1];
    ctx.fillRect(14, y, 132, 14);
    ctx.fillStyle = FARBEN[0];
    ctx.fillRect(15, y + 1, 130, 12);
    if (i === auswahl && Math.floor(bildZaehler / 20) % 3 !== 0) zeichneText(">", 18, y + 4);

    if (i === auswahl && loeschFrage) {
      zeichneText("WEG? A:JA B:NEIN", 28, y + 4, 3);
    } else if (st) {
      zeichneText(st.name, 28, y + 4);
      // Herzen des Spielstands
      const anzahl = st.maxHerzen / 2;
      for (let h = 0; h < anzahl; h++) {
        const rest = st.herzen - h * 2;
        const bild = rest >= 2 ? "herz" : rest === 1 ? "herzHalb" : "herzLeer";
        ctx.drawImage(FERTIG[bild], 142 - (anzahl - h) * 9, y + 4);
      }
    } else {
      zeichneText("- NEU -", 28, y + 4, 2);
    }
  }
  // Intro ansehen
  const iy = 116;
  ctx.fillStyle = FARBEN[auswahl === 3 ? 3 : 1];
  ctx.fillRect(40, iy, 80, 12);
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(41, iy + 1, 78, 10);
  if (auswahl === 3 && Math.floor(bildZaehler / 20) % 3 !== 0) zeichneText(">", 44, iy + 3);
  zeichneTextMitte("INTRO", iy + 3, 3);

  const hinweis = loeschFrage ? "" : auswahl === 3 ? "A: INTRO ANSEHEN" : staende[auswahl] ? "A: SPIELEN  B: LÖSCHEN" : "A: NEUES SPIEL";
  zeichneTextMitte(hinweis, 133, 2);
}

// ---------- Namenseingabe ----------
function zeichneNamensEingabe() {
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(0, 0, BREITE, HOEHE);
  zeichneTextMitte("WIE HEISST DU?", 6, 3);

  ctx.fillStyle = FARBEN[3];
  ctx.fillRect(40, 18, 80, 15);
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(41, 19, 78, 13);
  const strich = eingabeName.length < NAME_MAX && Math.floor(bildZaehler / 20) % 2 === 0 ? "_" : "";
  zeichneText(eingabeName + strich, 44, 22);

  const x0 = 16, y0 = 42;
  for (let i = 0; i < ZEICHEN.length; i++) {
    const s = i % RASTER_SPALTEN, z = Math.floor(i / RASTER_SPALTEN);
    const x = x0 + s * 16, y = y0 + z * 15;
    const zeichen = ZEICHEN[i];
    const gewaehlt = i === rasterPos;
    if (gewaehlt) {
      ctx.fillStyle = FARBEN[3];
      ctx.fillRect(x, y, zeichen === "OK" ? 17 : 15, 13);
    }
    const tx = zeichen === "OK" ? x + 3 : x + 5;
    zeichneText(zeichen, tx, y + 3, gewaehlt ? 0 : 3);
  }
  zeichneTextMitte("A: WÄHLEN  B: ZURÜCK", 112, 2);
  zeichneTextMitte("OK = FERTIG", 124, 2);
}

function zeichneSpielVorbei() {
  ctx.fillStyle = FARBEN[3];
  ctx.fillRect(20, 44, 120, 40);
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(22, 46, 116, 36);
  const t1 = "GAME OVER", t2 = "A: WEITER";
  zeichneText(t1, Math.round((BREITE - textBreite(t1)) / 2), 52);
  if (Math.floor(bildZaehler / 30) % 2 === 0) {
    zeichneText(t2, Math.round((BREITE - textBreite(t2)) / 2), 66, 2);
  }
}

function zeichnen() {
  if (modus === "titel") { zeichneTitel(); return; }
  if (modus === "film") { zeichneFilm(); return; }
  if (modus === "name") { zeichneNamensEingabe(); return; }
  if (modus === "scroll") { zeichneScroll(); return; }
  if (modus === "rutsche") { zeichneRutsche(); return; }
  ctx.save();
  if (beben > 0) ctx.translate(Math.round(Math.random() * 4 - 2), Math.round(Math.random() * 4 - 2));
  zeichneKarte();
  zeichneDeko();
  zeichneLachen();
  zeichneSachen();
  zeichneGegenstaende();
  zeichneBomben();
  zeichneFiguren();
  zeichneGegner();
  zeichneGolda();
  zeichneWald();
  zeichneSchwert();
  zeichneEffekte();
  ctx.restore();
  zeichneLeiste();
  if (modus === "menue") zeichneMenue();
  if (modus === "karte") zeichneWeltkarte();
  if (dialog) zeichneTextfeld();
  if (modus === "vorbei") zeichneSpielVorbei();
  if (modus === "tuer") {
    // Bildschirm wird hell und wieder normal
    const t = tuerWechsel.t;
    ctx.globalAlpha = t < 20 ? t / 20 : (40 - t) / 20;
    ctx.fillStyle = FARBEN[0];
    ctx.fillRect(0, 0, BREITE, ZEILEN * KACHEL);
    ctx.globalAlpha = 1;
  }
}

function zeichneScroll() {
  const p = scroll.t / scroll.dauer;
  const w = scroll.rx * BREITE, h = scroll.ry * ZEILEN * KACHEL;
  const camX = Math.round(p * w), camY = Math.round(p * h);
  ctx.fillStyle = FARBEN[0];
  ctx.fillRect(0, 0, BREITE, ZEILEN * KACHEL);
  zeichneKarte(scroll.alteKarte, -camX, -camY);
  zeichneKarte(karte, w - camX, h - camY);
  const gx = scroll.startX + (scroll.zielX + w - scroll.startX) * p;
  const gy = scroll.startY + (scroll.zielY + h - scroll.startY) * p;
  zeichneGolda(Math.round(gx - camX), Math.round(gy - camY));
  zeichneLeiste();
}

// =====================================================
//  BILDSCHIRMGRÖSSE & HAUPTSCHLEIFE
// =====================================================
function groesseAnpassen() {
  const touch = document.body.classList.contains("touch");
  const platzB = window.innerWidth - (touch ? 44 : 90);
  const platzH = window.innerHeight - (touch ? 300 : 150);
  const passend = Math.min(platzB / BREITE, platzH / HOEHE);
  const faktor = passend >= 2 ? Math.floor(passend) : Math.max(1, passend);
  canvas.style.width = BREITE * faktor + "px";
  canvas.style.height = HOEHE * faktor + "px";
}
window.addEventListener("resize", groesseAnpassen);
groesseAnpassen();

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
