# Ernährungsatlas Europa

Lokaler Naturatlas zu Nährstoffen, Lebensmitteln und dem Körper. Die Körpertafel ist eine Aquarellabbildung mit auswählbaren Bereichen. Demo-Inhalte sind gekennzeichnet. Referenzwerte und Mengen pro 100 g sind nicht erfunden.

Europa und Österreich ändern nur die Hervorhebung, nicht den Datenbestand. Profil, Tagebuch und importierte Referenzwerte bleiben im Browser, in IndexedDB.

## Entwicklung

```bash
npm run dev
npx tsc --noEmit
npm test
```

Die Fachtests liegen unter `src/domain` und `src/db`. Sie rechnen mit Proben, nicht mit den Texten des Atlas.

## Sicherung

Im Profil lässt sich Profil und Tagebuch als JSON exportieren und nur vollständig wieder einspielen. Das Tagebuch hat zusätzlich einen CSV-Export ohne erfundene Nährstoffmengen. Eine Referenzdatei wird abgelehnt, wenn Quelle, Lizenz oder Wert fehlen.

Beim ersten Öffnen führt ein kurzer Assistent durch Alter, Geschlecht, Referenzgruppe, Gewicht und Größe. Jeder Schritt darf leer bleiben. Später liegt er im Profil unter „Einrichtung erneut öffnen“. Größe und Gewicht werden nur verwendet, wenn ein importierter Referenzwert das ausdrücklich sagt.

Stand und Grenzen: [docs/status.md](docs/status.md). Sichtbare UI-Regeln: [docs/ui.md](docs/ui.md).
