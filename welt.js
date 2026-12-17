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
//   Dungeon:  x Mauer  d Steinboden  a Ausgang (Treppe)  ~ Kanalwasser  l Leiter
//             Z Schleusenrad  j Schlüssel am Haken  T verschlossene Tür  P Rohr (Pizzeria)
//             u Salzboden  v Salzboden (nicht begehbar)  Y Salzblock (schieben)  n Salzkristalle
//             o Rohrstück (Deckung beim Rattenkönig)  U Rutschrohr (bringt Golda ins Dorf)
//  "aenderungen": wenn ein Flag gesetzt ist, werden Kacheln ersetzt (z. B. Wasser weg)
//  "gegenstaende": liegen da, bis man sie aufhebt (Schlüssel, Öl, Salz, Herzen)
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
          tueren: { "5,2": { gebiet: "hoehle", bx: 0, by: 0, x: 32, y: 82 } },
        },
        // (1,0) Lichtung – erst erreichbar, wenn die Kanalisation nicht mehr überläuft
        //       (gemaltes Szenenbild; oben der Waldweg, links die Stufen zur Höhle)
        {
          hintergrund: "bg_lichtung",
          karte: [
            "TTTTT^TTTT",
            "TTTTTpTTTT",
            "T...Rp.R.T",
            "p.R......T",
            "T........T",
            "TTTTppTTTT",
            "TTTTppTTTT",
            "TTTTppTTTT",
          ],
          gegner: [[6, 3], [2, 4], [7, 4]],
          tueren: { "5,0": { gebiet: "wald", bx: 1, by: 2, x: 64, y: 82 } },
        },
        null,
      ],
      [
        null,
        // (1,1) Dorf West – Goldas Haus (links), Goldies Haus (rechts), Gully links vom Weg
        //       (gemaltes Szenenbild)
        {
          hintergrund: "bg_dorfwest",
          uebermalBilder: { ".": "dw_gras", "p": "dw_weg" },   // Gras und Weg aus dem Bild selbst
          karte: [
            "TTTTTpTTTT",
            "T.GGGGGG.T",
            "ThhhOGhhhT",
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
            "4,2": { gebiet: "kanal", bx: 0, by: 3, x: 32, y: 50 },
          },
          aenderungen: [
            { wenn: "gullyOffen", setze: [[4, 2, "Q"]] },
            { wenn: "dungeon1", setze: [[2, 1, "."], [3, 1, "."], [4, 1, "."], [5, 1, "p"], [6, 1, "."], [7, 1, "."], [5, 2, "p"]] },
          ],
        },
        // (2,1) Dorf Ost: Haus und Labor des verrückten Professors (gemaltes Szenenbild)
        {
          hintergrund: "bg_dorfost",
          karte: [
            "TTTTTTTTTT",
            "...=====.T",
            "..=======T",
            "..==((===T",
            ".........T",
            "........=T",
            ".......=.T",
            "==========",
          ],
          gegner: [],
          tueren: {
            "4,3": { gebiet: "labor", bx: 0, by: 0, x: 72, y: 94 },
            "5,3": { gebiet: "labor", bx: 0, by: 0, x: 72, y: 94 },
          },
        },
      ],
      [
        null,
        // (1,2) Strand – hier beginnt das Spiel. Rechts: Nashorn-Wachen vor dem Hafen
        //       (gemaltes Szenenbild; Fische springen ab und zu aus dem Wasser)
        {
          hintergrund: "bg_strand",
          uebermalBilder: { "S": "leer" },      // Sand ist im Bild schon da, wenn die Wachen weg sind
          fische: true,
          deko: [
            { bild: "nashorn", x: 144, y: 32, nichtWenn: "wachenWeg" },
            { bild: "nashorn", x: 144, y: 48, nichtWenn: "wachenWeg" },
          ],
          karte: [
            "TTTTTpTTTT",
            "T.f..p..BT",
            "KSSSSSSSSN",
            "KSSSSSSSSN",
            "KSSRSSSSKK",
            "MMMMMMMMMM",
            "MMMMMMMMMM",
            "MMMMMMMMMM",
          ],
          gegner: [[6, 3], [2, 3]],
          aenderungen: [{ wenn: "wachenWeg", setze: [[9, 2, "S"], [9, 3, "S"]] }],
        },
        // (2,2) Hafen West – gemaltes Bild: Bandreas Bazar (Tür oben), Treppe zum Steg, Fischer mit Boot
        {
          hintergrund: "bg_hafen_west",
          karte: [
            "==========",
            "===((=====",
            "__________",
            "_=__=_=___",
            "____======",
            "____Ö=====",
            "=__=ÖÖÖ===",
            "=_==ÖÖÖ===",
          ],
          gegner: [],
          tueren: {
            "3,1": { gebiet: "bazar", bx: 0, by: 0, x: 72, y: 94 },
            "4,1": { gebiet: "bazar", bx: 0, by: 0, x: 72, y: 94 },
          },
          figuren: [
            { id: "fischer", s: 2, z: 6, bild: "fischer_schimpft", nichtWenn: "bootLeer" },
            { id: "fischer", s: 2, z: 6, bild: "fischer_freut", wenn: "bootLeer" },
          ],
          deko: [{ bild: "wasserimboot", x: 66, y: 112, nichtWenn: "bootLeer" }],
        },
        // (3,2) Hafen Ost – gemaltes Bild: Marktstand (zu), Kran, Steg nach unten
        {
          hintergrund: "bg_hafen_ost",
          karte: [
            "==========",
            "==========",
            "_¤¤¤======",
            "_____=====",
            "=__=__====",
            "=__=======",
            "=__=======",
            "=__=======",
          ],
          gegner: [],
        },
      ],
    ],
  },

  // ---------------- DER WALD (nördlich der Lichtung) ----------------
  //        Spalte 0           Spalte 1             Spalte 2
  // Zeile 0: Bach (Bild)       Nebelwald (Bild)     Honigmühle   (Bach oben -> Nebelwald links, als Durchgang)
  // Zeile 1: Fuchsbau-Hecke   Wildschwein-Wiese    Pfeifen-Lichtung
  // Zeile 2: Felsen-Lichtung  Waldrand (Eingang)   Baustelle
  //  Neue Zeichen: F Felsen (Hebel)  J Baumstamm (Hebel)  X Dornen  E Fuchsbau
  //                q hohes Gras  i Pilze  I großer Pilz  # Sporennebel  * Glitzerstelle
  //                § Baustellenschild  @ Mühle  µ Mühlentür  ^ Waldweg
  wald: {
    raster: [
      [
        // (0,0) Bach mit Brücke – gemaltes Bild; die Brücke ist kaputt (Dana findet den Pflock)
        //       oben führt der Pfad in den Nebelwald
        {
          hintergrund: "bg_bach",
          karte: [
            "=====(====",
            "=====_====",
            "====___===",
            "==__=_=__=",
            "==========",
            "==__=_=__=",
            "===_____==",
            "====__====",
          ],
          gegner: [[7, 3, "spinne"]],
          tueren: { "5,0": { gebiet: "wald", bx: 1, by: 0, x: 20, y: 58 } },
          aenderungen: [{ wenn: "bruecke", setze: [[5, 4, "_"]] }],
          deko: [{ bild: "brueckenluecke", x: 76, y: 64, nichtWenn: "bruecke" }],
        },
        // (1,0) Nebelwald – gemaltes Bild; nur durch den Sporennebel erreichbar (mit Dana)
        {
          hintergrund: "bg_nebelwald",
          tueren: { "0,4": { gebiet: "wald", bx: 0, by: 0, x: 80, y: 20 } },
          karte: [
            "==========",
            "==========",
            "==========",
            "===____===",
            "(_________",
            "====____==",
            "==______==",
            "====__====",
          ],
          gegner: [[3, 3, "spinne"], [6, 3, "spinne"]],
        },
        // (2,0) Honigmühle
        {
          karte: [
            "TTTTTTTTTT",
            "TT.@@@@.TT",
            "T..@@@@..T",
            "T..@@µ@..T",
            "ppppp....T",
            "T....f...T",
            "Ti......iT",
            "TTTTTTTTTT",
          ],
          gegner: [],
          deko: [{ bild: "muehle", x: 53, y: 24 }],
        },
      ],
      [
        // (0,1) Fuchsbau-Hecke – dahinter glitzert etwas, oben geht es zum Bach
        {
          karte: [
            "TTTT..TTTT",
            "T*.f..*..T",
            "T.I....i.T",
            "XXXXEXXXXX",
            "T.....q..p",
            "T.q.R....p",
            "T...i..f.T",
            "TTTTT.TTTT",
          ],
          gegner: [[2, 5, "hoernchen"], [7, 4, "hoernchen"]],
        },
        // (1,1) Wildschwein-Wiese – oben Sporennebel
        {
          karte: [
            "TTTT##TTTT",
            "TK..##..KT",
            "T........T",
            "T.q....q.T",
            "p........T",
            "p..R..R..T",
            "T.f....f.T",
            "TTTTppTTTT",
          ],
          gegner: [[5, 3, "wildschwein"], [7, 5, "laubhaufen"]],
        },
        // (2,1) Pfeifen-Lichtung – nur über die Baustelle erreichbar
        {
          karte: [
            "TTTTTTTTTT",
            "T..q...K.T",
            "T.f..*...T",
            "T..i...f.T",
            "T....q...T",
            "T.R...i..T",
            "Tq.......T",
            "TTTTTTpTTT",
          ],
          gegner: [[3, 4, "igel"], [6, 5, "laubhaufen"], [2, 1, "hoernchen"]],
          gegenstaende: [{ art: "pfeife", s: 7, z: 2, flag: "pfeife" }],
        },
      ],
      [
        // (0,2) Felsen-Lichtung – ein Felsen versperrt den Weg nach oben
        {
          karte: [
            "TTTTT.TTTT",
            "TTT..F..TT",
            "T...ff...T",
            "T.R....q.p",
            "T..i...q.p",
            "Tq...*...T",
            "T.f...R..T",
            "TTTTTTTTTT",
          ],
          gegner: [[3, 5, "pilz"], [7, 2, "pilz"]],
        },
        // (1,2) Waldrand – hier kommt man von der Lichtung herein
        {
          karte: [
            "TTTTppTTTT",
            "T...pp..qT",
            "Tq..pp...T",
            "pppppppppp",
            "T.f.pp.i.T",
            "T.i.pp..fT",
            "Tq..pp...T",
            "TTTT^^TTTT",
          ],
          gegner: [[2, 1, "pilz"], [7, 5, "pilz"]],
          tueren: {
            "4,7": { gebiet: "insel", bx: 1, by: 0, x: 80, y: 18 },
            "5,7": { gebiet: "insel", bx: 1, by: 0, x: 80, y: 18 },
          },
        },
        // (2,2) Baustelle – ein Baumstamm liegt quer über dem Weg nach oben
        {
          karte: [
            "TTTTTTpTTT",
            "TTT...J..T",
            "T..q..p..T",
            "pppppppq.T",
            "T.*......T",
            "T..§.....T",
            "T.....f..T",
            "TTTTTTTTTT",
          ],
          gegner: [[3, 4, "maulwurf"], [7, 5, "maulwurf"]],
        },
      ],
    ],
  },

  // ---------------- BANDREAS BAZAR (alles mit BAN!) ----------------
  // 1/2/3 Tische mit Waren (Bananen, Bandana, Bandagen), 4/5/6 Regale (noch nicht zu kaufen)
  bazar: {
    raster: [[
      {
        karte: [
          "wwwwwwwwww",
          "w45bbbr6rw",
          "wbbbbbbbbw",
          "wbbbbbtttw",
          "wbbbbbbbbw",
          "wb1b2b3bbw",
          "wbbbbbbbbw",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 2, by: 2, x: 56, y: 34 },
          "5,7": { gebiet: "insel", bx: 2, by: 2, x: 56, y: 34 },
        },
        figuren: [{ id: "bandrea", s: 7, z: 2, bild: "bandrea_vorne" }],
      },
    ]],
  },

  // ---------------- HÄUSER ----------------
  goldasHaus: {
    raster: [[
      {
        hintergrund: "bg_golda_innen",
        karte: [
          "wwwwwwwwww",
          "wyy======w",
          "wyy=__=kcw",
          "wyy___==cw",
          "w===_____w",
          "w=______=w",
          "w==___===w",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 1, by: 1, x: 32, y: 66 },
          "5,7": { gebiet: "insel", bx: 1, by: 1, x: 32, y: 66 },
        },
        figuren: [{ id: "dana", s: 2, z: 4, bild: "dana_sitzt", wenn: "intro" }],
      },
    ]],
  },

  goldiesHaus: {
    raster: [[
      {
        hintergrund: "bg_goldie_innen",
        karte: [
          "wwwwwwwwww",
          "w========w",
          "w===___==w",
          "w========w",
          "w==_===_=w",
          "w==__=__=w",
          "w==_____=w",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 1, by: 1, x: 112, y: 66 },
          "5,7": { gebiet: "insel", bx: 1, by: 1, x: 112, y: 66 },
        },
        figuren: [{ id: "goldie", s: 7, z: 5, bild: "goldie" }],
      },
    ]],
  },

  labor: {
    raster: [[
      {
        hintergrund: "bg_labor",
        karte: [
          "wwwwwwwwww",
          "w========w",
          "w===__===w",
          "w===__===w",
          "w==____==w",
          "w==____==w",
          "w==____==w",
          "wwwweewwww",
        ],
        gegner: [],
        tueren: {
          "4,7": { gebiet: "insel", bx: 2, by: 1, x: 72, y: 58 },
          "5,7": { gebiet: "insel", bx: 2, by: 1, x: 72, y: 58 },
        },
        figuren: [{ id: "erle", s: 5, z: 3, bild: "erle" }],
      },
    ]],
  },

  // ---------------- DUNGEON 1, TEIL A: DIE GLUCKERNDE KANALISATION ----------------
  //        Spalte 0          Spalte 1          Spalte 2        Spalte 3
  // Zeile 0: K4 Schleim+Öl    K3 Krabbelraum    K8 Alligator    K9 Rissige Wand
  // Zeile 1: K7 Rattenraum    K2 Schleuse+Tür   K6              –
  // Zeile 2: –                K1 Einstieg       –               –
  // Zeile 3: R1 Rohr (Leiter) R2 Rohr           –               –
  kanal: {
    art: "dungeon",
    neustart: { gebiet: "kanal", bx: 0, by: 3, x: 32, y: 50, richtung: "rechts" },   // Game Over: Anfang des Dungeons
    raster: [
      [
        // K4 Schleimgang – oben in der Wand: das Abflussrohr der Pizzeria (Olivenöl!)
        {
          karte: [
            "xxxxxxPxxx",
            "xddddddddx",
            "xd~~~~~ddx",
            "xddddddddd",
            "xddddddddd",
            "xdd~~~~~dx",
            "xddddddddx",
            "xxddxxxxxx",
          ],
          gegner: [[4, 1, "schnecke"], [6, 6, "schnecke"], [5, 3, "schnecke"]],
          gegenstaende: [{ art: "oel", s: 6, z: 1, wenn: "oelRohr", flag: "oelGenommen" }],
        },
        // K3 Krabbelraum
        {
          karte: [
            "xxxxxxxxxx",
            "xddddddddx",
            "xddxddxddx",
            "dddddddddx",
            "dddddddddx",
            "xddxddxddx",
            "xddddddddx",
            "xxxxxddxxx",
          ],
          gegner: [[2, 1, "kakerlake"], [7, 1, "kakerlake"], [4, 4, "kakerlake"], [7, 6, "silberfisch"]],
        },
        // K8 Zwischenboss: Kanal-Alligator (rechts geht's erst nach dem Sieg weiter)
        {
          karte: [
            "xxxxxxxxxx",
            "xddddddddx",
            "xddddddddx",
            "xddddddddx",
            "xddddddddx",
            "xddddddddx",
            "xddddddddx",
            "xxxxxddxxx",
          ],
          gegner: [[4, 2, "alligator"]],
          // Game Over beim Zwischenboss: im Raum davor (K6) aufwachen
          neustartDavor: { ausser: "alligator", ort: { gebiet: "kanal", bx: 2, by: 1, x: 80, y: 34, richtung: "oben" } },
          aenderungen: [{ wenn: "alligator", setze: [[9, 3, "d"], [9, 4, "d"]] }],
        },
        // K9 Rissige Wand – dahinter die Treppe zur Salzhöhle
        {
          karte: [
            "xxxxxxxxxx",
            "xddddxxxxx",
            "xddddxdddx",
            "dddddCdadx",
            "dddddxdddx",
            "xddddxdddx",
            "xddddxxxxx",
            "xxxxxxxxxx",
          ],
          gegner: [[2, 2, "ratte"]],
          tueren: { "7,3": { gebiet: "hoehle", bx: 4, by: 0, x: 112, y: 66 } },
        },
      ],
      [
        // K7 Rattenraum – hier kann man das Olivenöl gleich ausprobieren
        {
          karte: [
            "xxddxxxxxx",
            "xddddddddx",
            "xddddddddx",
            "xddddddddd",
            "xddddddddd",
            "xddddddddx",
            "xddddddddx",
            "xxxxxxxxxx",
          ],
          gegner: [[2, 5, "ratte"], [6, 6, "ratte"], [7, 2, "ratte"]],
        },
        // K2 Schleuse: Rad (links oben), Wasser mit Schlüssel am Haken
        {
          karte: [
            "xxxxxddxxx",
            "xdZdddd~~x",
            "xdddddd~jx",
            "ddddddd~~T",
            "ddddddd~~x",
            "xdddddd~~x",
            "xdddddd~~x",
            "xxxxxddxxx",
          ],
          gegner: [],
          aenderungen: [{
            wenn: "schleuse",
            setze: [[2, 1, "z"], [7, 1, "d"], [8, 1, "d"], [7, 2, "d"], [8, 2, "d"], [7, 3, "d"], [8, 3, "d"],
                    [7, 4, "d"], [8, 4, "d"], [7, 5, "d"], [8, 5, "d"], [7, 6, "d"], [8, 6, "d"]],
          }],
          gegenstaende: [{ art: "schluessel", s: 8, z: 2, wenn: "schleuse", flag: "schluessel1" }],
        },
        // K6 hinter der verschlossenen Tür
        {
          karte: [
            "xxxxxddxxx",
            "xddddddddx",
            "xddddddddx",
            "dddddddddx",
            "xddddddddx",
            "xddddddddx",
            "xddddddddx",
            "xxxxxxxxxx",
          ],
          gegner: [[3, 2, "kakerlake"], [6, 5, "ratte"]],
        },
        null,
      ],
      [
        null,
        // K1 Einstieg
        {
          karte: [
            "xxxxxddxxx",
            "xddddddddx",
            "xddddddddx",
            "x~~dddd~~x",
            "xddddddddx",
            "xddddddddx",
            "xddddddddx",
            "xxxxxddxxx",
          ],
          gegner: [[2, 2, "ratte"], [7, 5, "ratte"]],
        },
        null,
        null,
      ],
      [
        // R1 Rohr mit Leiter nach oben (zurück ins Dorf)
        {
          karte: [
            "xxxxxxxxxx",
            "xxxxxxxxxx",
            "xxxxxxxxxx",
            "xldddddddd",
            "xddddddddd",
            "xxxxxxxxxx",
            "xxxxxxxxxx",
            "xxxxxxxxxx",
          ],
          gegner: [[7, 3, "ratte"]],
          tueren: { "1,3": { gebiet: "insel", bx: 1, by: 1, x: 64, y: 50 } },
        },
        // R2 Rohr mit Knick nach oben
        {
          karte: [
            "xxxxxddxxx",
            "xxxxxddxxx",
            "xxxxxddxxx",
            "dddddddxxx",
            "dddddddxxx",
            "xxxxxxxxxx",
            "xxxxxxxxxx",
            "xxxxxxxxxx",
          ],
          gegner: [[5, 1, "silberfisch"]],
          // nach dem Sieg: Die Ratten machen Wahlkampf – hier geht es nicht weiter
          aenderungen: [{ wenn: "republik", setze: [[5, 2, "!"], [6, 2, "!"], [4, 3, "%"]] }],
        },
        null,
        null,
      ],
    ],
  },

  // ---------------- DUNGEON 1, TEIL B: DIE SALZHÖHLE ----------------
  // Von rechts nach links: S1 Grotte -> S2 Steine -> S3 Kombi -> S4 Vorraum -> S5 Rattenkönig
  hoehle: {
    art: "dungeon",
    neustart: { gebiet: "kanal", bx: 0, by: 3, x: 32, y: 50, richtung: "rechts" },   // Salzhöhle gehört zu Dungeon 1
    raster: [[
      // S5 Rattenkönig (Thron oben in der Mitte). Nach dem Sieg: Treppe hinaus in den Wald
      {
        karte: [
          "xxxxxxxxxx",
          "xuuvvvvuux",
          "xuuvvvvuux",
          "xuuuuuuuuu",
          "xuouuuuouu",
          "xuuuuuuuux",
          "xxuuuouuux",
          "xxxxxxxxxx",
        ],
        gegner: [[4, 2, "rattenkoenig"]],
        // Gittertor schließt sich hinter Golda; wer verliert, wacht im Vorraum (S4) auf
        bosstor: {
          boss: "rattenkoenig", innen: 9 * 16 - 4, felder: [[9, 3], [9, 4]],
          aufwachen: { gebiet: "hoehle", bx: 1, by: 0, x: 80, y: 66, richtung: "links" },
        },
        aenderungen: [
          { wenn: "rattenkoenig", setze: [[1, 6, "a"]] },
          { wenn: "salz", setze: [[7, 6, "U"]] },
          { wenn: "republik", setze: [[9, 3, "&"], [9, 4, "&"], [8, 2, "$"]] },   // Wahlkampf-Absperrung          // Rutschrohr erscheint, sobald das Salz eingesammelt ist
        ],
        tueren: {
          "1,6": { gebiet: "insel", bx: 0, by: 0, x: 80, y: 50 },
          // durchs Rohr rutschen und im Dorf aus dem Gully schießen
          "7,6": { gebiet: "insel", bx: 1, by: 1, x: 64, y: 50, rutsche: true },
        },
        gegenstaende: [{ art: "salz", s: 4, z: 4, wenn: "rattenkoenig", flag: "salz" }],
      },
      // S4 Vorraum: Herzen und ein Notfall-Kaffeeautomat
      {
        karte: [
          "xxxxxxxxxx",
          "xnuuuuuunx",
          "xuuuuuuuux",
          "uuuuuuuuuu",
          "uuuuuuuuux",
          "xuuuuuuuux",
          "xnuuucuunx",
          "xxxxxxxxxx",
        ],
        gegner: [],
        gegenstaende: [
          { art: "herz", s: 3, z: 2 }, { art: "herz", s: 6, z: 2 }, { art: "herz", s: 4, z: 5 },
        ],
      },
      // S3 Kombination: Salzblock wegschieben, rissige Wand sprengen, Ratten mit Öl
      {
        karte: [
          "xxxxxxxxxx",
          "xuuuuuuuux",
          "xuuuuuuuux",
          "CYuuuuuuuu",
          "xuuuuuuuuu",
          "xuuuuuuuux",
          "xnuuuuuunx",
          "xxxxxxxxxx",
        ],
        gegner: [[4, 2, "salzratte"], [7, 5, "salzratte"], [5, 5, "salzratte"]],
      },
      // S2 Steine (der alte Höhlenraum)
      {
        karte: [
          "xxxxxxxxxx",
          "xuuuuuuuux",
          "xuuCuuuuCx",
          "uuuuuuxuuu",
          "uuuuuuxuuu",
          "xuuuuuuuux",
          "xuuuuuuuCx",
          "xxxxxxxxxx",
        ],
        gegner: [[3, 5, "matschling"], [7, 2, "salzratte"]],
      },
      // S1 Salzgrotte: Salzblock aus der Wand schieben
      {
        karte: [
          "xxxxxxxxxx",
          "xnuuxuuunx",
          "xuuuYuuuux",
          "uuuuYuuuax",
          "uuuuYuuuux",
          "xuuuxuuuux",
          "xnuuxuuunx",
          "xxxxxxxxxx",
        ],
        gegner: [[2, 2, "salzratte"], [6, 5, "salzratte"]],
        tueren: { "8,3": { gebiet: "kanal", bx: 3, by: 0, x: 112, y: 66 } },
      },
    ]],
  },
};

// Hier beginnt ein neues Spiel
const START = { gebiet: "insel", bx: 1, by: 2, x: 3 * 16, y: 2 * 16, richtung: "unten" };
