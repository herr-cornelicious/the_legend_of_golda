// =====================================================
//  DIE WELT VON GOLDA
//  Hier stehen alle Karten. Jedes Gebiet besteht aus Bildschirmen
//  (je 10 Kacheln breit, 8 hoch), die nebeneinander liegen.
//
//  Zeichen auf den Karten:
//   Draußen:  T Baum  R Stein  C rissiger Stein (Bombe!)  B Busch (Schwert!)
//             W Wasser  M Meer  . Gras  f Blumen  p Weg  S Sand
//             h Dach  H Hauswand  D Haustür  K Felswand  L Höhleneingang
//             N Nashorn-Wache  G übergelaufene Kanalbrühe  O Gullydeckel
//   Drinnen:  w Wand  b Holzboden  e Ausgang (Fußmatte)  t Tisch  k Kessel
//             y Bett (speichern)  r Regal  c Kaffeevollautomat (Herzen)
//   Schild:   s Ortsschild
//   Dungeon:  x Mauer  d Steinboden  a Ausgang (Treppe)
//
//  art: "dungeon" = Dungeon (Steinboden unter Steinen usw.)
//  "gegner": Liste von [Spalte, Zeile]
//  "tueren": "Spalte,Zeile" der Tür -> wohin sie führt
//  "figuren": Leute zum Ansprechen (A drücken). wenn: "intro" = erst nach der Anfangsszene
// =====================================================

const GEBIETE = {
  // ---------------- DIE INSEL (Oberwelt) ----------------
  // raster[Zeile][Spalte]; null = dort ist (noch) nichts
  //
  //        Spalte 0      Spalte 1          Spalte 2
  // Zeile 0: Wald+Höhle   Lichtung          –
  // Zeile 1: –            Dorf West         Dorf Ost
  // Zeile 2: –            Strand (START)    Hafen
  insel: {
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
            "TTTTTTTTTT",
          ],
          gegner: [[2, 5], [7, 5]],
          tueren: { "5,2": { gebiet: "hoehle", bx: 0, by: 0, x: 72, y: 94 } },
        },
        // (1,0) Lichtung – erst erreichbar, wenn die Kanalisation nicht mehr überläuft
        {
          karte: [
            "TTTTTTTTTT",
            "T.WW.B..CT",
            "T.WW...B.T",
            "pppppppp.T",
            "TB..fp...T",
            "TR..Bp..BT",
            "T..f.pR..T",
            "TTTTTpTTTT",
          ],
          gegner: [[6, 1], [2, 5], [7, 6]],
        },
        null,
      ],
      [
        null,
        // (1,1) Dorf West: Goldas Haus (links), Goldies Haus (rechts),
        //       Gullydeckel (Eingang Kanalisation), oben übergelaufene Kanalbrühe
        {
          karte: [
            "TTTTTpTTTT",
            "T..GGGG..T",
            "ThhhOphhhT",
            "THDH.pHDHT",
            "T.pppppppp",
            "TB..sp.f.T",
            "T.f..p..BT",
            "TTTTTpTTTT",
          ],
          gegner: [[2, 6]],
          tueren: {
            "2,3": { gebiet: "goldasHaus", bx: 0, by: 0, x: 72, y: 94 },
            "7,3": { gebiet: "goldiesHaus", bx: 0, by: 0, x: 72, y: 94 },
          },
        },
        // (2,1) Dorf Ost: Labor des Professors
        {
          karte: [
            "TTTTTTTTTT",
            "T..hhh...T",
            "T..HDH.f.T",
            "T...p..B.T",
            "pppppp...T",
            "T....B...T",
            "T.f.....fT",
            "KKKKKKKKKK",
          ],
          gegner: [],
          tueren: {
            "4,2": { gebiet: "labor", bx: 0, by: 0, x: 72, y: 94 },
          },
        },
      ],
      [
        null,
        // (1,2) Strand – hier beginnt das Spiel. Rechts: Nashorn-Wachen vor dem Hafen
        {
          karte: [
            "TTTTTpTTTT",
            "T.f..p..BT",
            "KSSSSSSSSN",
            "KSSSSSSSSN",
            "KSSRSSSSKK",
            "MMSSSSSSMM",
            "MMMMMMMMMM",
            "MMMMMMMMMM",
          ],
          gegner: [[6, 4], [2, 3]],
        },
        // (2,2) Hafen – noch gesperrt (Wachen)
        {
          karte: [
            "KKKKKKKKKK",
            "KhhhhK...K",
            "KHHHHK.t.K",
            "SSSSSSSSSK",
            "SSSSSSSSSK",
            "SSSSbbbbbK",
            "MMMMbbMMMM",
            "MMMMbbMMMM",
          ],
          gegner: [],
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
          "wybbbbbrrw",
          "wybtbbbkcw",
          "wbbbbbbbbw",
          "wbbbbbbbbw",
          "wbbbbbbbbw",
          "wbbbbbbbbw",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 1, by: 1, x: 32, y: 66 },
          "5,7": { gebiet: "insel", bx: 1, by: 1, x: 32, y: 66 },
        },
        figuren: [{ id: "dana", s: 2, z: 4, bild: "dana1", spiegeln: true, wenn: "intro" }],
      },
    ]],
  },

  goldiesHaus: {
    raster: [[
      {
        karte: [
          "wwwwwwwwww",
          "wrrbbbbbyw",
          "wbbbbbbbyw",
          "wbbbtbbbbw",
          "wbbbbbbbbw",
          "wtbbbbbbbw",
          "wbbbbbbbbw",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 1, by: 1, x: 112, y: 66 },
          "5,7": { gebiet: "insel", bx: 1, by: 1, x: 112, y: 66 },
        },
        figuren: [{ id: "goldie", s: 6, z: 4, bild: "goldie" }],
      },
    ]],
  },

  labor: {
    raster: [[
      {
        karte: [
          "wwwwwwwwww",
          "wrrrbbrrrw",
          "wbbbbbbbbw",
          "wttbbbbttw",
          "wbbbbbbbbw",
          "wbbbkbbbbw",
          "wbbbbbbbbw",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 2, by: 1, x: 64, y: 50 },
          "5,7": { gebiet: "insel", bx: 2, by: 1, x: 64, y: 50 },
        },
        figuren: [{ id: "erle", s: 5, z: 3, bild: "erle" }],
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
const START = { gebiet: "insel", bx: 1, by: 2, x: 3 * 16, y: 2 * 16, richtung: "unten" };
