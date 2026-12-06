# UI-Regeln, Ist-Stand

Gilt für das, was bereits in [src/styles.css](../src/styles.css) und [src/components/layout/app-shell.tsx](../src/components/layout/app-shell.tsx) liegt. Neue Seiten sollen diese Bausteine verwenden, nicht neue Farben erfinden.

## Tokens

| Rolle | Token | Verwendung |
| --- | --- | --- |
| Waldgrün | `forest` `#244b38` | Navigation, primäre Aktion, Überschriften |
| Tinte | `ink` `#1c3328` | Fließtext |
| Salbei | `sage` `#758b78` | Augenbrauen, Kategoriezeilen |
| Ocker | `ochre` `#b88a49` | Fokusring, aktive Markierung. Nicht als kleine Schrift auf Creme. |
| Creme | `cream` `#f3efe3` | Seitengrund, Text auf Waldgrün |
| Papier | `paper` `#f7f4ec` | Karten |
| Schaum | `foam` `#e6eee7` | Hover, Auswahlfläche |
| Linie | `line` `#d9d1c0` | Rahmen |
| Gedämpft | `muted` `#5c6a62` | Nebentext |

Schriften: Inter für UI, Source Serif 4 für Titel. Beide werden lokal über Fontsource geladen.

## Vorhandene Klassen

- `.folio` Karte
- `.btn`, `.btn-primary`, `.btn-quiet` Aktionen, Mindesthöhe 44px
- `.chip` kurze Kennzeichnung, unter anderem `Demo`
- `.field` Eingabe und Auswahl
- `.eyebrow` Abschnittslabel

Suche und Filter sind heute native `.field`-Elemente auf der jeweiligen Seite, keine eigene Komponente. Aufklappbares steht als `details`/`summary`, nicht als gemeinsame Accordion-Komponente. Tabs gibt es nicht als Baustein.

## Layout

Desktop: feste linke Navigation, 16rem, Waldgrün. Schmal: Menüknopf und dieselbe Liste als Schublade. Regionenwahl Europa/Österreich sitzt in der Kopfzeile.

Illustrationen bleiben Aquarelltafeln. Kleine UI-Symbole bleiben Lucide, nicht handgezeichnet.

## Inhalt

Demo-Inhalte tragen die Kennzeichnung Demo. Fehlende Mengen bleiben der Satz „nicht hinterlegt“. Keine Fitness-Ringe, keine rote Warnfläche für einen überschrittenen Referenzwert, solange keine Obergrenze aus einer Quelle existiert.
