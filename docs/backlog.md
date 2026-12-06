# Backlog

Audit vom 6. Dezember 2026. Es wird immer nur der nächste offene Schritt gebaut.

## Erledigt

| Schritt | Stand |
| --- | --- |
| Onboarding | Erledigt. Sechs Schritte, Fortschritt, Zurück, Weiter, jederzeit Später. Unvollständige Angaben bleiben leer. Danach im Profil wieder öffenbar. Lokal, inklusive JSON-Backup Version 2. |
| Körper, Tagebuch, lokale Datenbank | Bleiben. Nicht neu gebaut. |

## Nächster Schritt

Lebensmittel aus einer zitierfähigen Tabelle übernehmen. Vorgesehen ist die Ciqual-Tabelle 2025 der Anses, mit der Quellenangabe „Anses. 2025. Ciqual French food composition table.“ Der Download war in dieser Sitzung nicht möglich: Zenodo antwortete mit 403 und 504, die Ciqual-Seite mit Wartung. Es wurden deshalb keine 100 Lebensmittel und keine Nährstoffzahlen ergänzt.

Die Aufnahme sperrt bereits einen Messwert ohne Quelle und ohne Einheit. Vorhandene Einträge haben weiterhin `null`.

## Offen

| Aufgabe | Stand | Was fehlt |
| --- | --- | --- |
| 3 Lebensmitteldaten | Blockiert | Etwa 100 geprüfte Lebensmittel mit Menge je 100 g, Portion, essbarem Anteil, Zubereitung, Herkunft, Saison, Lagerfähigkeit und Quelle. Das Modell kann Menge, Einheit, Zubereitung, essbaren Anteil und Quelle speichern. Portionen und Saisons sind leer. |
| 4 Regionalität | Offen | Europa und Österreich sind Text plus Hervorhebung. Österreich filtert die Lebensmittel nicht. Herkunft, Etablierung, Anbaubarkeit, Produktion, Rassen und Sorten sind keine eigenen Datensätze. |
| 5 Saison | Offen | Der Kalender filtert Monat, Region und Gruppe. Es gibt keine Ernte-, Lager- oder Anbaureihen. Tierisches hat keine erfundene Ernte. |
| 6 Nutrition Engine | Teilweise | Aufnahme, Einheiten, Tages- und Zeitraummittel, Prozent und getrennte Obergrenze sind als Funktionen da und getestet. Die Tagebuchansicht zeigt kein Prozent, kein Complete ab 100 % und keine Abweichung, weil Mengen und Referenzwerte fehlen. Gewicht und Größe gelten nur bei `per-kg` oder `per-cm`. |

Referenzwerte für Personengruppen sind weiterhin nicht enthalten. Sie werden nicht aus Ciqual abgeleitet.
