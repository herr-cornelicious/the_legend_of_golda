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
- **Nach Dungeon 1:** Ratten-Republik (friedliche Ratten, Wahlkampf-Absperrung). Erle gibt den Archimedes-Hebel (Felsen schieben, Baumstämme wegrollen).
- **Wald (erste Version):** 7 Bildschirme nördlich der Lichtung: Rauchhörnchen, Wildschwein, Fliegenpilz (Sporen bremsen), Igel, Baustellen-Maulwurf, Laubhaufen; Dienstpfeife; Fuchsbau und Sporennebel (später mit Dana); Honigmühle (Fortsetzung folgt).
- **Hafen (gemaltes Bild, 2 Bildschirme):** Pfeife schickt die Nashorn-Wachen in den Feierabend, Fischer am Ufer (Pömpel-Quest, Weltkarte), Bandreas Bazar: Waren hochheben und an der Kasse bezahlen (Bananen 5, Bandana 10, Bandagen 15 Taler); wer klaut, heißt im Hafen BANDIT.
- **Szenenbilder im Wald:** Bach mit kaputter Brücke und Nebelwald (hinter Fuchsbau/Nebel, für Dana), Spinnen seilen sich ab. Honigmühle jetzt rechts vom Nebelwald.

## Steuerung

- Computer: Pfeiltasten oder W A S D, Stock/Ansprechen = Leertaste oder J, Gadget = K, Inventar = Enter oder M
- Tablet/Handy: Steuerkreuz, A = Stock/Ansprechen, B = Gadget, START = Inventar

## Ideen für später

- Steampunk-Elemente (Zahnräder, Dampfmaschinen, mechanische Gadgets)

## Dateien

- `KONZEPT.md` – Geschichte, die 8 Dungeons, Gadgets, Stoffe, Missionsdesign-Regeln, Plan für Dungeon 1
- `film.js` – Intro-Film (Strand → Kamerafahrt nach oben → Explosion im Alchemistenschloss), jede Taste überspringt
- `LOESUNG.md` – Lösungsweg Schritt für Schritt (wird mit jedem Bauschritt erweitert)

- `index.html` – die Seite mit dem Spielbildschirm
- `style.css` – das Aussehen (Konsolen-Gehäuse, Knöpfe)
- `texte.js` – **alle Dialoge** zum Ändern
- `dungeon.js` – Inventar, Gadgets, Rätsel, Gegner und Bosse
- `bilder_gegner.js`, `bilder_bosse.js`, `bilder_vorlagen.js` – die umgewandelten Zeichnungen
- `welt.js` – **alle Karten** (Insel, Häuser, Dungeons) zum Bearbeiten: Buchstaben = Kacheln, dazu Gegner und Türen
- `game.js` – das eigentliche Spiel (Figuren, Steuerung, Kämpfe, Speichern)
