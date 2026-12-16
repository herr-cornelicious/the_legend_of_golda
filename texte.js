// =====================================================
//  ALLE TEXTE DES SPIELS – hier kannst du alles ändern!
//
//  So funktioniert's:
//  - Jede Zeile in Anführungszeichen ist eine Sprechblase.
//  - "NAME: Text" -> der Name erscheint über dem Text.
//    Ohne Namen (z. B. bei Schildern) einfach nur den Text schreiben.
//  - Lange Texte werden automatisch umgebrochen und auf
//    mehrere Seiten verteilt (weiter mit A).
//  - Am Ende jeder Zeile steht ein Komma.
// =====================================================

const TEXTE = {
  // ---------- Anfangsszene am Strand ----------
  intro: {
    anfang: [
      "GOLDA: Was für ein schöner Tag am Strand, Dana!",
      "DANA: Wuff! Wuff!",
    ],
    nachBeben: [
      "GOLDA: Huch! Was war das denn?",
      "GOLDA: Bäh! Was riecht hier auf einmal so komisch?",
    ],
    nachMatsch: [
      "DANA: Jauuuul!",
    ],
    ende: [
      "GOLDA: Dana! Warte doch!",
      "GOLDA: Sie ist bestimmt nach Hause gelaufen. Ich muss hinterher!",
    ],
  },

  // ---------- Dana (wartet in Goldas Haus) ----------
  dana: [
    "DANA: Wuff... (Dana zittert. Sie bleibt lieber hier drin.)",
  ],

  // ---------- Goldie, die Nachbarin ----------
  goldie: {
    erstes: [
      "GOLDIE: Golda! Hast du das auch gespürt? Die ganze Insel hat gewackelt!",
      "GOLDIE: Und über dem Alchemistenschloss steigt dicker Rauch auf. Grün und lila!",
      "GOLDIE: Seitdem stinkt es aus dem Gully. Die Kanalisation ist übergelaufen!",
      "GOLDIE: Geh doch mal zu Prof. Erle. Das Labor ist ganz rechts im Dorf.",
    ],
    danach: [
      "GOLDIE: Prof. Erle wohnt ganz rechts im Dorf. Pass auf dich auf!",
    ],
    poempel: [
      "GOLDIE: Ach, der Pömpel! Mein Klo war verstopft, seit die Kanalisation übergelaufen ist.",
      "GOLDIE: Hier, nimm ihn mit. Er ist ... frisch gewaschen. Fast.",
    ],
    nachDungeon: [
      "GOLDIE: Golda! Die Brühe ist weg und mein Klo geht wieder. Du bist eine Heldin!",
    ],
  },

  // ---------- Gefundene Sachen ----------
  funde: {
    hebel: ["Du hast den HEBEL bekommen!", "Stell dich vor einen Felsen oder Baumstamm und drücke B."],
    pfeife: ["Du hast eine DIENSTPFEIFE gefunden!", "Da ist das Wappen der Behörde drauf. Die hat bestimmt ein Nashorn verloren."],
    karte: ["Du hast die WELTKARTE bekommen!", "Stell sie im Menü auf B und drück B, um sie anzusehen."],
    poempel: [
      "Du hast den PÖMPEL (Saug-o-Mat 3000) bekommen!",
      "Drücke START (oder Enter) für das Inventar und lege ihn auf B.",
    ],
    oel: [
      "PLATSCH! Aus dem Rohr der Pizzeria fällt eine Flasche OLIVENÖL!",
      "Mit B gießt du eine Öllache. Wer darauf tritt, rutscht aus!",
    ],
    schluessel: [
      "Du hast einen SCHLÜSSEL gefunden!",
    ],
    salz: [
      "Du hast den SALZKRISTALL gefunden! Der erste von 8 Stoffen!",
      "Golda fühlt sich stärker: ein Herz mehr!",
    ],
  },

  // ---------- Rutschrohr nach dem Rattenkönig ----------
  rutsche: [
    "PLOPP! Golda schießt aus dem Gully - mitten in Bievengeck!",
  ],
  rutscheTipp: [
    "Da hinten hat sich ein Rohr geöffnet. Hinein und ab nach Hause!",
  ],

  // ---------- Kanalisation ----------
  gullyMitPoempel: [
    "Der Gullydeckel klemmt. Vielleicht hilft der Pömpel? Leg ihn auf B!",
  ],
  gullyAuf: [
    "PLOPP! Der Saug-o-Mat reißt den Deckel hoch. Eine Leiter führt nach unten.",
  ],
  rad: {
    klemmt: [
      "Das Schleusenrad quietscht und ruckelt ... total eingerostet!",
    ],
    geoelt: [
      "Golda gießt Olivenöl auf das Rad. Jetzt müsste es gehen!",
    ],
    dreht: [
      "Quiiiietsch ... das Rad dreht sich! Gluck, gluck, gluck - das Wasser läuft ab!",
    ],
    schluessel: [
      "Da! Der Schlüssel ist vom Haken gefallen!",
    ],
    offen: [
      "Die Schleuse ist offen.",
    ],
  },
  tuer: {
    zu: ["Die Tür ist abgeschlossen. Hier braucht man einen Schlüssel."],
    auf: ["Klick! Die Tür ist offen."],
  },
  rohr: [
    "Aus dem Rohr riecht es nach Pizza ... Da oben ist wohl die Pizzeria.",
  ],
  alligator: {
    auftritt: [
      "ALLIGATOR: Hey! Wer trampelt durch MEINE Rohre?",
      "ALLIGATOR: Ich bin hier der Kanalmeister. Und Schildkröten sind nicht angemeldet!",
    ],
    besiegt: [
      "ALLIGATOR: Uff ... rutschig hier unten. Na gut, geh schon durch.",
    ],
  },
  koenig: {
    auftritt: [
      "RATTENKÖNIG: Ich bin der Rattenkönig, und diese Toilette ist mein Thron!",
      "RATTENKÖNIG: Das Salz gehört MIR! Untertanen, packt sie!",
    ],
    tipp: [
      "GOLDA: Hm ... eine Toilette? Da hilft bestimmt der Pömpel!",
    ],
    plopp: [
      "PLOPP! Der Pömpel saugt den Rattenkönig vom Thron! Jetzt ist er verwundbar!",
    ],
    besiegt: [
      "RATTENKÖNIG: Nein ... mein Thron ... mein Salz ...",
    ],
  },

  // ---------- Prof. Erle (Biber, Labor) ----------
  erle: {
    erstes: [
      "PROF. ERLE: Golda! Gut, dass du da bist. Tritt bitte nicht auf die Reagenzgläser.",
      "PROF. ERLE: Der Rauch kommt aus dem Alchemistenschloss. Da ist ein Experiment schiefgegangen. Ein riesiges!",
      "PROF. ERLE: Die Matschlinge da draußen sind Chemie-Schleim. Und es werden immer mehr.",
      "PROF. ERLE: Für einen Gegentrank brauchen wir 8 Stoffe. Der erste ist Salz.",
      "PROF. ERLE: Aber die Salzratten haben meinen ganzen Vorrat geklaut! Sie hausen hinter der Kanalisation.",
      "PROF. ERLE: Hier, das habe ich gerade erfunden. Das wirst du brauchen!",
    ],
    holePoempel: [
      "PROF. ERLE: In die Kanalisation kommst du nur mit meinem Saug-o-Mat 3000!",
      "PROF. ERLE: Der kriegt jeden Gullydeckel auf. Aber ... den hat Goldie ausgeliehen.",
    ],
    bomben: [
      "Du hast BOMBEN bekommen!",
      "Drücke B, um eine Bombe zu legen. Damit sprengst du rissige Steine.",
    ],
    danach: [
      "PROF. ERLE: Die Salzratten sind hinter der Kanalisation. Mit Bomben kommst du durch rissige Wände!",
    ],
    hebel: [
      "PROF. ERLE: Salz! Wunderbar! Der erste Stoff für den Gegentrank.",
      "PROF. ERLE: Probier das mal zu Hause: Salz in warmem Wasser auflösen, einen Faden hineinhängen und ein paar Tage warten.",
      "PROF. ERLE: Dann wachsen am Faden kleine Salzkristalle!",
      "PROF. ERLE: Und jetzt ab in den Wald im Norden. Da liegen dicke Felsen und Baumstämme herum.",
      "PROF. ERLE: Dafür habe ich das hier: meinen Archimedes-Hebel!",
      "PROF. ERLE: Gib mir einen festen Punkt, und ich hebe die Welt aus den Angeln! ... Oder wenigstens einen Felsen.",
    ],
    danachHebel: [
      "PROF. ERLE: Im Wald im Norden hilft dir der Hebel weiter. Viel Glück!",
    ],
    nachDungeon: [
      "PROF. ERLE: Salz! Wunderbar! Der erste Stoff für den Gegentrank.",
      "PROF. ERLE: Und die Brühe im Dorf ist auch weg. Jetzt kommst du nach Norden!",
    ],
  },

  // ---------- Nashorn-Wachen vor dem Hafen ----------
  wache: [
    "WACHE: Halt! Hier kommt keiner durch!",
    "WACHE: Der Hafen ist behördlich gesperrt. Anordnung von ganz oben.",
  ],

  // ---------- Dinge, die man ansprechen kann ----------
  bett: [
    "Golda kuschelt sich kurz in ihr Bett ... Spiel gespeichert!",
  ],
  kaffee: [
    "BRRRZZZZ! Der Vollautomat macht einen extra starken Kaffee.",
    "Alle Herzen sind wieder voll!",
  ],
  gully: [
    "Der Gullydeckel klemmt. Darunter blubbert und gluckert es.",
  ],
  // ---------- Wald und Hafen ----------
  felsen: ["Ein dicker Felsen. Viel zu schwer zum Schieben."],
  baumstamm: ["Ein umgestürzter Baumstamm versperrt den Weg."],
  felsenTipp: ["GOLDA: Prof. Erle hat bestimmt eine Idee."],
  hebelTipp: ["GOLDA: Dafür habe ich doch den Hebel! Stell ihn auf B und drück B."],
  dornen: ["Autsch! Lauter Dornen."],
  fuchsbau: [
    "Ein Fuchsbau unter der Dornenhecke. Dahinter glitzert etwas.",
    "GOLDA: Viel zu klein für mich. Aber Dana würde da durchpassen!",
  ],
  nebel: [
    "Dichter Sporennebel. Man sieht die Pfote vor Augen nicht.",
    "GOLDA: Hier verlaufe ich mich. Dana könnte den Weg erschnüffeln!",
  ],
  baustelle: [
    "BAUSTELLE",
    "Hier wird seit 30 Jahren gebaut. Bitte haben Sie Geduld.",
  ],
  muehle: [
    "Die Honigmühle. Drinnen summt und brummt es.",
    "FORTSETZUNG FOLGT!",
  ],
  wacheTipp: ["GOLDA: Hm ... Wachen hören doch immer auf Pfeifsignale."],
  pfeife: {
    wachen: [
      "TRRRRRILLL!",
      "WACHE: Was? Der Pfiff! Ist schon Feierabend?",
      "WACHE: Schichtende! Ab nach Hause!",
    ],
    danach: ["GOLDA: Der Weg zum Hafen ist frei!"],
  },
  fischer: {
    voll: ["FISCHER: Mein Boot läuft voll Wasser! Mit dem Eimer schaffe ich das nie!"],
    tipp: ["GOLDA: Mein Pömpel saugt doch alles weg! Ich stell mich ans Boot und drück B."],
    geschafft: [
      "SCHLUUUUURP!",
      "FISCHER: Mein Boot! Trocken wie ein Keks!",
      "FISCHER: Hier, nimm meine Weltkarte. Ich kenne die Insel sowieso auswendig.",
    ],
    danach: ["FISCHER: In Bandreas Bazar gibt es schöne Halstücher. Die stehen auch Hunden!"],
    bandit: ["FISCHER: Ah, der BANDIT! Ich behalte meine Fische lieber im Auge."],
  },
  stand: {
    angebot: ["BANDANAS! Nur 20 Taler das Stück.", "Du hast noch nicht genug Taler."],
    gekauft: ["Du hast ein BANDANA gekauft!", "Das ist für Dana."],
    danach: ["Das Bandana steht Dana bestimmt super!"],
  },
  standZu: ["Der Marktstand ist zu. Ein Zettel: ALLES JETZT DRINNEN IN BANDREAS BAZAR!"],
  waren: {
    ware1: ["MAMPF! Eine Banane. Zwei Herzen zurück!"],
    ware2: ["Du hast ein BANDANA! Das ist für Dana."],
    ware3: ["Golda wickelt sich eine Bandage um. Alle Herzen voll!"],
  },
  bandrea: {
    erstes: [
      "BANDREA: Willkommen in Bandreas Bazar! Hier gibt es alles mit BAN!",
      "BANDREA: Oh, ein Hundefreund? Das Bandana da vorne ist wie gemacht für deinen Hund!",
      "BANDREA: Nimm dir, was du willst, und bring es mir an die Kasse.",
    ],
    danach: ["BANDREA: Nimm dir, was du brauchst, und bring es mir an die Kasse!"],
    zuWenig: ["BANDREA: Dafür reichen deine Taler leider nicht."],
    vollHand: ["Du hast schon etwas in der Hand."],
    ausverkauft: ["AUSVERKAUFT!"],
    halt: ["BANDREA: HALT! Erst bezahlen!"],
    geklaut: [
      "Golda rennt mit der Ware hinaus ... Bandrea hat nichts gemerkt!",
      "Ab jetzt nennen dich alle im Hafen BANDIT!",
    ],
    bandit: ["BANDREA: DU! BANDIT! Ich hab dich genau gesehen ... na ja, fast."],
  },
  bandanaFuerDana: ["Das Bandana ist für Dana."],
  republik: {
    danke: [
      "RATTE: Halt, halt! Nicht hauen!",
      "RATTE: Danke, dass du uns von der Tyrannei des Rattenkönigs befreit hast!",
      "RATTE: Wir bauen jetzt unsere neue Republik auf!",
      "RATTE: Hier, ein kleines Dankeschön aus der Staatskasse!",
    ],
    tschuess: [
      "RATTE: Es lebe die Republik! Ich muss los - wir wählen gleich einen Bürgermeister!",
    ],
  },
  wahlkampf: [
    "HEUTE WAHLKAMPF! BITTE NICHT STÖREN!",
    "- Die Ratten-Republik",
  ],
  absperrung: [
    "Eine Absperrung. Dahinter quieken Ratten aufgeregte Wahlreden.",
    "GOLDA: Hier komme ich heute wohl nicht weiter.",
  ],
  bruehe: [
    "Igitt! Hier ist die Kanalisation übergelaufen. Da kommt keiner durch.",
  ],
  schild: [
    "BIEVENGECK",
    "Hier ist die Welt noch in Ordnung.",
  ],
};
