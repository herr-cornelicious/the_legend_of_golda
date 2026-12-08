# The Legend of Golda

Ein kleines Abenteuer-Spiel im Stil der alten Game-Boy-Spiele – läuft direkt im Browser.

## Stand

- **Schritt 1 (fertig):** Golda (Schildkröte mit Irokese und Kapuzenmantel) läuft über den ersten Bildschirm.
- **Schritt 3 (fertig):** Schwert (A), Bomben (B), Matschlinge als Gegner, Herzen, Taler, Büsche zum Abschneiden, rissige Steine zum Sprengen, Game Over.
- **Speichern (fertig):** Startbildschirm mit 3 Spielständen und Namenseingabe; speichert automatisch im Browser des Geräts (alle 5 Sekunden und bei wichtigen Ereignissen).
- **Schritt 2 (fertig):** Welt aus mehreren Bildschirmen mit Scrollen. Start am Strand; darüber das Dorf (Goldas Haus, Goldies Haus, Labor des Professors); rechts der Hafen, von Nashorn-Wachen gesperrt; Dorfausgang nach Norden durch übergelaufene Kanalisation versperrt. Dahinter Lichtung, Wald und Höhle.
- **Start:** Golda hat nur einen Spazierstock, noch keine Bomben.
- **Dialoge & Szenen (fertig):** Textfelder, Figuren zum Ansprechen (A), Anfangsszene am Strand mit Dana, Goldie, Prof. Erle (gibt die Bomben), Nashorn-Wachen; Bett = Speichern, Kaffeevollautomat = Herzen auffüllen, Ortsschild Bievengeck.
- Schritt 4: Truhen, Schlüssel, Türen und ein kleiner Dungeon
- Schritt 5: Figuren mit Dialogen
- Schritt 6: Feinschliff (Geräusche, Spielstand speichern)

- **Dungeon 1 (erste Version):** Pömpel von Goldie holen, Gully öffnen, Kanalisation (Rohre, Schleuse, Öl, Schlüssel, Tür, Kanal-Alligator), Salzhöhle (Salzblöcke schieben, Rattenkönig), Salzkristall als 1. Stoff. Inventar mit START/Enter/M.

## Steuerung

- Computer: Pfeiltasten oder W A S D, Stock/Ansprechen = Leertaste oder J, Gadget = K, Inventar = Enter oder M
- Tablet/Handy: Steuerkreuz, A = Stock/Ansprechen, B = Gadget, START = Inventar

## Ideen für später

- Steampunk-Elemente (Zahnräder, Dampfmaschinen, mechanische Gadgets)

## Dateien

- `KONZEPT.md` – Geschichte, die 8 Dungeons, Gadgets, Stoffe, Missionsdesign-Regeln, Plan für Dungeon 1

- `index.html` – die Seite mit dem Spielbildschirm
- `style.css` – das Aussehen (Konsolen-Gehäuse, Knöpfe)
- `texte.js` – **alle Dialoge** zum Ändern
- `dungeon.js` – Inventar, Gadgets, Rätsel, Gegner und Bosse
- `bilder_gegner.js`, `bilder_bosse.js`, `bilder_vorlagen.js` – die umgewandelten Zeichnungen
- `welt.js` – **alle Karten** (Insel, Häuser, Dungeons) zum Bearbeiten: Buchstaben = Kacheln, dazu Gegner und Türen
- `game.js` – das eigentliche Spiel (Figuren, Steuerung, Kämpfe, Speichern)
