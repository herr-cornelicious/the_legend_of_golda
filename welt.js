// =====================================================
//  DIE WELT VON GOLDA
//  Hier stehen alle Karten. Jedes Gebiet besteht aus Bildschirmen
//  (je 10 Kacheln breit, 8 hoch), die nebeneinander liegen.
//
//  Zeichen auf den Karten:
//   Draußen:  T Baum  R Stein  C rissiger Stein (Bombe!)  B Busch (Schwert!)
//             W Wasser  M Meer  . Gras  f Blumen  p Weg  S Sand
//             h Dach  H Hauswand  D Haustür  K Felswand  L Höhleneingang
//   Drinnen:  w Wand  b Holzboden  e Ausgang (Fußmatte)  t Tisch  k Kessel
//   Dungeon:  x Mauer  d Steinboden  a Ausgang (Treppe)
//
//  art: "dungeon" = Dungeon (Steinboden unter Steinen usw.)
//  "gegner": Liste von [Spalte, Zeile]
//  "tueren": "Spalte,Zeile" der Tür -> wohin sie führt
// =====================================================

const GEBIETE = {
  // ---------------- DIE INSEL (Oberwelt) ----------------
  insel: {
    // raster[Zeile][Spalte] – also 2 Reihen mit je 3 Bildschirmen
    raster: [
      [
        // (0,0) Wald mit Höhle
        {
          karte: [
            "TTTTTTTTTT",
            "TKKKKKKKKT",
            "TKKKKLKKKT",
            "T..f.ppppp",
            "T.B..p.B.T",
            "T..R.p...T",
            "TB...p.f.T",
            "TTTTTpTTTT",
          ],
          gegner: [[2, 5], [7, 5]],
          tueren: { "5,2": { gebiet: "hoehle", bx: 0, by: 0, x: 72, y: 94 } },
        },
        // (1,0) Lichtung – hier beginnt das Spiel
        {
          karte: [
            "TTTTTTTTTT",
            "T.WW.B..CT",
            "T.WW...B.T",
            "pppppppp.p",
            "TB..f..p.T",
            "TR..B..pBT",
            "T..f..Rp.T",
            "TTTTTTTpTT",
          ],
          gegner: [[6, 1], [2, 5], [5, 6]],
        },
        // (2,0) Dorf
        {
          karte: [
            "TTTTTTTTTT",
            "ThhhT.hhhT",
            "THDHT.HDHT",
            "pppppppp.T",
            "T.....p..T",
            "T..f..p.BT",
            "T.f...p..T",
            "TTTTTTpTTT",
          ],
          gegner: [],
          tueren: {
            "2,2": { gebiet: "goldasHaus", bx: 0, by: 0, x: 72, y: 94 },
            "7,2": { gebiet: "labor", bx: 0, by: 0, x: 72, y: 94 },
          },
        },
      ],
      [
        // (0,1) Strand West
        {
          karte: [
            "TTTTTpTTTT",
            "T.f..p..BT",
            "TB...p...T",
            "SSSSSSSSSS",
            "SSRSSSSSSS",
            "SSSSSSSSSS",
            "MMMMMMMMMM",
            "MMMMMMMMMM",
          ],
          gegner: [[6, 4]],
        },
        // (1,1) Strand Mitte
        {
          karte: [
            "TTTTTTTpTT",
            "T.B....p.T",
            "T...f..p.T",
            "SSSSSSSSSS",
            "SSSSSSSSSS",
            "SSSSRSSSSS",
            "MMMMMMMMMM",
            "MMMMMMMMMM",
          ],
          gegner: [[2, 4]],
        },
        // (2,1) Strand Ost
        {
          karte: [
            "TTTTTTpTTT",
            "T...B.p..T",
            "T.f...p..T",
            "SSSSSSSSST",
            "SSSSSSSSST",
            "SSSSSSSSRT",
            "MMMMMMMMMM",
            "MMMMMMMMMM",
          ],
          gegner: [[4, 4]],
        },
      ],
    ],
  },

  // ---------------- HÄUSER ----------------
  goldasHaus: {
    raster: [[
      {
        karte: [
          "wwwwwwwwww",
          "wbbbbbbbbw",
          "wbtbbbbkbw",
          "wbbbbbbbbw",
          "wbbbbbbbbw",
          "wbbbbbbbbw",
          "wbbbbbbbbw",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 2, by: 0, x: 32, y: 50 },
          "5,7": { gebiet: "insel", bx: 2, by: 0, x: 32, y: 50 },
        },
      },
    ]],
  },

  labor: {
    raster: [[
      {
        karte: [
          "wwwwwwwwww",
          "wttbbbbttw",
          "wbbbbbbbbw",
          "wbbbtbbbbw",
          "wbbbbbbbbw",
          "wtbbbbbbtw",
          "wbbbbbbbbw",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 2, by: 0, x: 112, y: 50 },
          "5,7": { gebiet: "insel", bx: 2, by: 0, x: 112, y: 50 },
        },
      },
    ]],
  },

  // ---------------- DUNGEON 1: DIE HÖHLE ----------------
  hoehle: {
    art: "dungeon",
    raster: [[
      // (0,0) Eingangsraum
      {
        karte: [
          "xxxxxxxxxx",
          "xddddddddx",
          "xdxddddxdx",
          "xddddddddd",
          "xddddddddd",
          "xdxddddxdx",
          "xddddddddx",
          "xxxxaaxxxx",
        ],
        gegner: [[3, 2], [6, 4]],
        tueren: {
          "4,7": { gebiet: "insel", bx: 0, by: 0, x: 80, y: 50 },
          "5,7": { gebiet: "insel", bx: 0, by: 0, x: 80, y: 50 },
        },
      },
      // (1,0) zweiter Raum
      {
        karte: [
          "xxxxxxxxxx",
          "xddddddddx",
          "xddCddddCx",
          "ddddddxddx",
          "ddddddxddx",
          "xddddddddx",
          "xdddddddCx",
          "xxxxxxxxxx",
        ],
        gegner: [[4, 2], [7, 5], [3, 5]],
      },
    ]],
  },
};

// Hier beginnt ein neues Spiel
const START = { gebiet: "insel", bx: 1, by: 0, x: 4 * 16, y: 3 * 16, richtung: "unten" };
