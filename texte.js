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
    bomben: [
      "Du hast BOMBEN bekommen!",
      "Drücke B, um eine Bombe zu legen. Damit sprengst du rissige Steine.",
    ],
    danach: [
      "PROF. ERLE: Die Salzratten sind hinter der Kanalisation. Mit Bomben kommst du durch rissige Wände!",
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
  bruehe: [
    "Igitt! Hier ist die Kanalisation übergelaufen. Da kommt keiner durch.",
  ],
  schild: [
    "BIEVENGECK",
    "Bitte die Matschlinge nicht füttern.",
  ],
};
