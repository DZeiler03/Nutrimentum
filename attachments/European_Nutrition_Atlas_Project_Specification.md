# European Nutrition Atlas
## Vollständige Projekt- und Implementierungsspezifikation für einen Coding-/Builder-Agenten

**Dokumentstatus:** Produktkonzept und technische Umsetzungsvorgaben  
**Projektname:** European Nutrition Atlas  
**Sprache der Anwendung:** Deutsch (erste Version)  
**Plattform:** Installierbare Offline-Web-App (PWA)  
**Designrichtung:** Wissenschaftlicher Naturatlas + modernes Informations-Dashboard  
**Primärregion:** Europa  
**Zusätzlicher Regionalmodus:** Österreich  
**Entwicklungsprinzip:** Modular, lokal, in kleinen überprüfbaren Schritten

---

# 0. Arbeitsauftrag an den Builder-Agenten

Du bist der technische Implementierungspartner für dieses Projekt. Lies dieses Dokument vollständig, bevor du Änderungen am Projekt vornimmst.

Deine Aufgabe ist nicht, in einem einzigen Durchlauf eine möglichst große Demo-Oberfläche zu erzeugen. Entwickle eine funktionierende Anwendung schrittweise. Jeder Schritt muss auf dem vorherigen aufbauen, testbar sein und einen klaren, überprüfbaren Abschluss haben.

## Verbindliche Arbeitsweise

1. **Untersuche zuerst das vorhandene Repository.** Falls bereits Dateien, Konfigurationen oder Code existieren, analysiere sie und erhalte brauchbare Arbeit. Überschreibe oder lösche nichts ohne sachlichen Grund.
2. **Erstelle einen konkreten Umsetzungsplan aus den Meilensteinen dieses Dokuments.** Beginne mit dem kleinsten offenen Schritt.
3. **Implementiere immer nur einen kleinen, zusammenhängenden Schritt auf einmal.** Vermeide große Änderungen, die gleichzeitig Navigation, Datenbank, Berechnungslogik und Design betreffen.
4. **Prüfe nach jedem Schritt** mindestens TypeScript, Linting (falls eingerichtet), relevante Tests und einen Produktions-Build. Behebe Fehler, bevor du weitergehst.
5. **Arbeite innerhalb eines Meilensteins die kleinen Schritte der Reihe nach ab.** Beginne keinen neuen Meilenstein, bevor der aktuelle abgeschlossen und überprüft ist.
6. **Halte an jeder Meilensteingrenze an.** Berichte kurz, was funktioniert, welche Dateien geändert wurden, welche Prüfungen erfolgreich waren und welcher Meilenstein als Nächstes folgt. Warte auf die Anweisung, den nächsten Meilenstein zu beginnen.
7. **Stelle nicht wegen jeder Kleinigkeit Rückfragen.** Triff bei unkritischen UI- und Implementierungsdetails vernünftige Entscheidungen und dokumentiere sie. Frage nur nach, wenn eine Entscheidung Datenintegrität, Lizenzrechte, Sicherheit oder eine grundlegende Produktanforderung beeinflusst.
8. **Erfinde keine wissenschaftlichen Werte.** Fehlende Daten bleiben als fehlend markiert. Erzeuge keine plausibel klingenden Nährstoffwerte, Referenzwerte, Saisonzeiten, Herkunftsangaben oder gesundheitlichen Aussagen.
9. **Demo-Daten müssen sichtbar als Demo-Daten gekennzeichnet sein.** Sie dürfen nicht wie verifizierte wissenschaftliche Daten erscheinen.
10. **Keine Attrappen als fertige Funktion ausgeben.** Ein Button muss funktionieren oder klar als noch nicht implementiert gekennzeichnet sein. Diagramme müssen reale Daten aus dem Datenmodell verwenden, nicht nur hartcodierte Beispielwerte.
11. **Halte die Anwendung offline-fähig.** Keine zur Laufzeit zwingend benötigten externen APIs, Fonts, Bilder, Analytics-Dienste oder Cloud-Datenbanken.
12. **Dokumentiere Architekturentscheidungen.** Wenn du vom vorgeschlagenen Stack abweichst, erkläre kurz warum und ändere die Dokumentation entsprechend.

## Definition von „fertig“ für einen Schritt

Ein Schritt gilt erst als abgeschlossen, wenn:
- die Funktion tatsächlich implementiert ist;
- sie sich mit den vorgesehenen Daten bedienen lässt;
- es keine TypeScript- oder Build-Fehler gibt;
- relevante Berechnungen durch Tests abgesichert sind;
- der Offline-Grundsatz nicht verletzt wurde;
- die Oberfläche zum einheitlichen Designsystem passt;
- der Abschluss kurz dokumentiert wurde.

---

# 1. Produktvision

Der **European Nutrition Atlas** ist eine wissenschaftlich fundierte, visuell ansprechende Wissensplattform über menschliche Ernährung und regional verfügbare Lebensmittel in Europa.

Die Anwendung soll verständlich erklären:

- welche Vitamine, Mineralstoffe, Spurenelemente, Proteine, Aminosäuren, Fette, Fettsäuren, Kohlenhydrate, Ballaststoffe, Wasser und weitere relevante Nährstoffe der Körper benötigt;
- welche Referenzwerte für unterschiedliche Altersgruppen und Referenzgruppen gelten;
- welche Lebensmittel diese Nährstoffe liefern und in welchen Mengen;
- woher Pflanzen und Tiere ursprünglich stammen und wo sie heute etabliert, anbaubar, haltbar oder tatsächlich produziert werden;
- wann Lebensmittel in Europa und speziell in Österreich saisonal verfügbar sind;
- welche Nährstoffe im Körper gespeichert werden können, wo und in welcher Form;
- welche Nährstoffe an bestimmten biologischen Funktionen beteiligt sind;
- welche Lebensmittelkombinationen ernährungsphysiologisch sinnvoll sind;
- welche Nahrungsbestandteile begrenzt werden sollten und in welchen Lebensmitteln sie vorkommen können.

Zusätzlich enthält die Anwendung ein Ernährungstagebuch. Dort eingetragene Lebensmittel werden automatisch mit der lokalen Nährstoffdatenbank verknüpft und in Tages-, Wochen- und Monatsauswertungen berücksichtigt.

**Das Produkt ist kein typischer Fitness-Tracker, kein Abnehmprogramm und kein Kalorienzähler.** Es ist in erster Linie ein interaktiver Ernährungs-, Lebensmittel- und Naturatlas.

## 1.1 Leitprinzipien

1. Wissenschaftliche Nachvollziehbarkeit vor dekorativen Funktionen.
2. Regionalität und Saisonalität sind zentrale Produktmerkmale.
3. Europa ist der Standard; Österreich ist ein vollständig integrierter Regionalmodus.
4. Lebensmittel, Nährstoffe, Referenzwerte, Körperfunktionen, Saisonalität und Tagebuch sind über ein gemeinsames Datenmodell verbunden.
5. Fehlende Daten werden niemals als Null oder als erfundener Wert dargestellt.
6. Die App speichert Daten lokal und arbeitet nach dem ersten Laden ohne Internetverbindung.
7. Die Oberfläche bleibt ruhig und übersichtlich. Vertiefende Erklärungen werden bei Bedarf auf- und zugeklappt.
8. Das Design verwendet einen konsistenten, eigens erstellten Illustrationsstil.

---

# 2. Produktumfang und klare Abgrenzung

## 2.1 Bestandteil der ersten Produktversion

- Dashboard mit persönlicher Nährstoffübersicht.
- Auswahl zwischen Europa und Österreich.
- Persönliches Profil mit Alter, Referenzgruppe und optionalem Körpergewicht.
- Tages-, Wochen- und Monatsansicht.
- Nährstoffatlas mit Detailseiten.
- Lebensmittelatlas mit Pflanzen, Tieren und regionalen Nutztierrassen.
- Herkunfts- und Regionalitätsklassifizierung.
- Saisonkalender für Pflanzen und Lebensmittel.
- Angaben zu Frischernte, Lagerware und Anbauform.
- Nährstoffmengen pro 100 g und pro verständlicher Portion.
- Roh- und zubereitete Zustände, sofern verlässliche Daten vorliegen.
- Nährstoffspeicherung und Speicherorte.
- Nährstoffkombinationen und Wechselwirkungen.
- Interaktiver, stilisierter Körperatlas.
- Ernährungstagebuch mit Mahlzeiten und Mengen.
- Prozentuale Nährstoffauswertung inklusive Complete-Anzeige und Überschreitung der Referenz.
- Wissensbereich zu Zucker, gesättigten Fettsäuren, Transfettsäuren, Natrium/Salz und weiteren begrenzungsrelevanten Bestandteilen.
- Quellenangaben, Datenqualität und Datenstand.
- Lokale Datenspeicherung, Import und Export.
- Installierbare und offline nutzbare PWA.

## 2.2 Nicht Bestandteil der ersten Version

- Kein Benutzerkonto und kein Cloud-Backend.
- Keine Synchronisierung zwischen mehreren Geräten.
- Keine verpflichtende Internetverbindung zur Laufzeit.
- Keine Tiefkühl-Lebensmittel als eigene Lebensmittelkategorie.
- Keine Fitness- oder Trainingsfunktionen.
- Keine Gewichtsabnahmeziele, Diätpläne oder Kaloriendefizit-Funktionen.
- Keine Social-Features, Ranglisten oder öffentliche Profile.
- Keine KI-generierten medizinischen Diagnosen oder Behandlungsempfehlungen.
- Kein Barcode-Scanner in der ersten Version.
- Keine automatische Bilderkennung von Mahlzeiten in der ersten Version.

Spätere Erweiterungen dürfen vorbereitet werden, sollen aber die erste Version nicht unnötig verkomplizieren.

---

# 3. Informationsarchitektur und Sitemap

Die Anwendung besitzt eine linke Hauptnavigation auf Desktop-Geräten. Auf schmalen Bildschirmen wird sie durch ein kompaktes Menü ersetzt. Jede Hauptfunktion erhält eine eigene Seite. Detailinformationen werden innerhalb der jeweiligen Seite über Tabs, Abschnitte oder aufklappbare Bereiche organisiert.

## 3.1 Hauptnavigation

1. **Dashboard**
2. **Nährstoffatlas**
3. **Lebensmittelatlas**
4. **Saisonkalender**
5. **Nährstoffkombinationen**
6. **Körperatlas**
7. **Ernährungstagebuch**
8. **Ernährungswissen**
9. **Wissensbibliothek**
10. **Profil & Einstellungen**

## 3.2 Dashboard

Zweck: schneller Überblick über den erfassten Zeitraum und Einstieg in die wichtigsten Bereiche.

Inhalte:
- Begrüßung und ausgewähltes Profil.
- Regionsumschalter Europa / Österreich.
- Zeitfilter Tag / Woche / Monat; Standard ist Woche.
- Nährstofffortschritt mit Ist-Menge, Referenzwert, Prozent und Einheit.
- Complete-Markierung bei erreichtem Referenzwert, sofern dieser als Zielwert sinnvoll dargestellt werden kann.
- Anzeige, wie weit ein Wert über dem Referenzwert liegt.
- Separate Anzeige einer wissenschaftlich festgelegten Obergrenze, sofern vorhanden.
- Schnellzugriff „Lebensmittel eintragen“.
- Kürzlich erfasste Lebensmittel.
- Saisonale Lebensmittel passend zur gewählten Region und zum aktuellen Monat.
- Hinweise auf unvollständige Tagebuchdaten.

Das Dashboard darf nicht überladen werden. Detailtexte, Datenquellen und Erklärungen werden überklappbar eingeblendet.

## 3.3 Nährstoffatlas

Oberkategorien:
- Vitamine: A, B-Komplex, C, D, E und K.
- Mengenelemente.
- Spurenelemente.
- Proteine und Aminosäuren.
- Fette und Fettsäuren.
- Kohlenhydrate.
- Ballaststoffe.
- Wasser.
- Weitere ernährungsphysiologisch relevante Bestandteile.

Jede Nährstoff-Detailseite enthält, soweit belastbare Informationen vorhanden sind:
1. Kurzbeschreibung.
2. Biologische Funktionen.
3. Referenzwerte nach Alter und Referenzgruppe.
4. Referenzwert-Typ und Einheit.
5. Tagesbedarf und abgeleitete Zeitansichten.
6. Speicherfähigkeit, Speicherort und Speicherform.
7. Bedeutung einer regelmäßigen Zufuhr.
8. Aufnahme und Bioverfügbarkeit.
9. Wechselwirkungen mit anderen Nährstoffen.
10. Lebensmittelquellen, sortierbar nach Region und Nährstoffmenge.
11. Mögliche Folgen einer langfristig unzureichenden oder übermäßigen Zufuhr, mit sachlichen Quellen.
12. Obergrenzen, sofern wissenschaftlich definiert.
13. Quellen und Aktualisierungsdatum.

## 3.4 Lebensmittelatlas

Kategorien:
- Gemüse.
- Obst und Beeren.
- Getreide und Pseudogetreide.
- Hülsenfrüchte.
- Nüsse und Samen.
- Kräuter und Gewürze.
- Speisepilze.
- Rind, Schwein, Schaf, Ziege und weitere Nutztiere.
- Geflügel.
- Süßwasser- und Meeresfisch.
- Eier.
- Milch und Milchprodukte.
- Honig und weitere regionale Produkte.

Jede Lebensmittel-Detailseite enthält:
- Name und Illustrationen/Fotos.
- Beschreibung.
- Lebensmittelgruppe.
- Botanische Art oder Tierart.
- Sorte oder Nutztierrasse, sofern relevant.
- Ursprüngliche geografische Herkunft.
- Etablierung und Verbreitung in Europa.
- Anbaubarkeit oder Haltung in Österreich.
- Dokumentierte Produktionsländer und Regionen.
- Saison und Lagerfähigkeit.
- Anbau- oder Haltungsform, soweit bekannt.
- Essbarer Anteil.
- Nährstoffwerte pro 100 g.
- Nährstoffwerte pro typischer Portion.
- Roh- und Zubereitungszustand.
- Umrechnung in alltagsnahe Maße.
- Besonders relevante Nährstoffe.
- Passende Nährstoffkombinationen.
- Quellen und Datenqualität.

Bei tierischen Lebensmitteln müssen Rasse, Fleischstück, Milchprodukt oder Ei als eigene, sinnvoll verknüpfte Informationen abgebildet werden. Es darf nicht pauschal ein Nährstoffprofil einer Rasse auf jedes Fleischstück übertragen werden.

## 3.5 Saisonkalender

Ansichten:
- Monatsansicht.
- Lebensmittel-Kalender.
- Filter nach Europa / Österreich.
- Filter nach Obst, Gemüse, Kräutern, Pilzen.
- Frische Ernte.
- Regionale Lagerware.
- Freiland und geschützter Anbau/Gewächshaus.

Saisonzeiten müssen regional differenziert und quellenbasiert sein. Keine universellen Monate angeben, wenn die Verfügbarkeit stark von Region, Sorte oder Anbauverfahren abhängt.

Für Tiere gibt es keine künstliche Ernte-Saison. Tierische Lebensmittel erhalten stattdessen Angaben zu Herkunft, Haltung, regionaler Produktion und Verfügbarkeit, sofern Daten vorhanden sind.

## 3.6 Nährstoffkombinationen

Funktionen:
- Suche nach einem Nährstoff und Anzeige passender Lebensmittelkombinationen.
- Erklärung des biologischen Zusammenhangs.
- Angabe, ob eine Wechselwirkung gut belegt, begrenzt belegt oder noch unsicher ist.
- Mahlzeiten-Builder mit Lebensmitteln und Mengen.
- Berechnung der resultierenden Nährstoffmengen.
- Anzeige, welche Nährstoffe durch welche Zutat beigetragen werden.

Beispiele für wissenschaftlich nachvollziehbare Zusammenhänge:
- Vitamin C kann die Aufnahme von Nicht-Häm-Eisen verbessern.
- Nahrungsfett unterstützt die Aufnahme fettlöslicher Vitamine.
- Unterschiedliche Proteinquellen können unterschiedliche Aminosäureprofile ergänzen.

Keine pauschalen „Superfood“- oder Heilversprechen.

## 3.7 Körperatlas

Eine eigene Seite mit einer interaktiven SVG-Illustration des menschlichen Körpers.

Mögliche anklickbare Bereiche:
- Augen und Sehvorgang.
- Gehirn und Nervensystem.
- Herz und Kreislauf.
- Knochen und Zähne.
- Muskeln.
- Haut und Haare.
- Immunsystem.
- Verdauungssystem.
- Blutbildung.

Interaktionspfad:

**Körperbereich → biologische Funktion → beteiligte Nährstoffe → Lebensmittelquellen → Mengen und Referenzwerte.**

Die Zuordnung muss biologisch korrekt und quellenbasiert sein. Die Anwendung darf nicht den Eindruck erwecken, ein einzelnes Lebensmittel heile oder behandle ein Organ.

## 3.8 Ernährungstagebuch

Funktionen:
- Datum auswählen.
- Mahlzeiten wie Frühstück, Mittagessen, Abendessen und Zwischenmahlzeiten.
- Lebensmittel suchen und hinzufügen.
- Gramm oder passende Portionsmaße angeben.
- Menge und Zubereitungszustand auswählen.
- Eintrag bearbeiten oder löschen.
- Häufig verwendete Lebensmittel und Mahlzeiten speichern.
- Rezepte und eigene Mahlzeiten erstellen.
- Tag als vollständig erfasst markieren.
- Tages-, Wochen- und Monatsauswertung.

Unvollständige Tage dürfen bei Durchschnittsberechnungen nicht unbemerkt als Tage mit null Aufnahme gezählt werden.

## 3.9 Ernährungswissen

Kompakte, gut erklärte Wissensseiten zu:
- Zucker und freien Zuckern.
- Gesättigten Fettsäuren.
- Transfettsäuren.
- Natrium und Salz.
- Alkohol, sofern als Nähr-/Ernährungsbestandteil erläutert.
- Weitere Stoffe, deren Aufnahme begrenzt werden sollte.

Zu jedem Thema:
- Was ist es?
- Welche Funktion oder Wirkung hat es?
- Warum sollte die Aufnahme begrenzt werden?
- In welchen Lebensmittelgruppen oder Produkten kann es vorkommen?
- Was ist bei der Interpretation von Zutatenlisten und Nährwertangaben zu beachten?
- Quellen.

Keine Lebensmittel pauschal als „giftig“, „schlecht“ oder „verboten“ klassifizieren. Zwischen möglichen Quellen, tatsächlichen Zutaten und analysierten Mengen unterscheiden.

## 3.10 Wissensbibliothek

- Glossar.
- Erklärung von Referenzwert-Begriffen.
- Wissenschaftliche Quellen.
- Datenstände und Versionen.
- Methodik der Nährstoffberechnung.
- Hinweise zu Datenqualität und Unsicherheit.

## 3.11 Profil & Einstellungen

Felder:
- Alter bzw. Altersgruppe.
- Referenzgruppe für die Zuordnung wissenschaftlicher Nährstoffwerte.
- Optionales Körpergewicht.
- Standardregion: Europa oder Österreich.
- Standardzeitraum: Woche.
- Maßeinheiten.
- Datensicherung und Datenexport.
- Import eines Backups.

Körpergewicht darf nur in Berechnungen einfließen, bei denen die verwendete wissenschaftliche Referenz tatsächlich gewichtsbezogen ist. Das Programm darf daraus keine pauschalen Multiplikatoren für alle Nährstoffe ableiten.

Keine Gewichtsziele, Abnehmziele oder Kaloriendefizit-Funktionen.

---

# 4. Nährstoff-Fortschritt und Prozentlogik

Dies ist eine zentrale Funktion und muss korrekt umgesetzt werden.

## 4.1 Anzeige einer Nährstoffkarte

Jede Karte zeigt, soweit sinnvoll:
- Aufgenommene Menge.
- Referenzmenge.
- Prozent des Referenzwerts.
- Fehlende Menge bis zum Referenzwert oder Menge über dem Referenzwert.
- Einheit.
- Dezentes Complete-Symbol bei erreichtem Referenzwert.
- Gesonderte Anzeige einer Obergrenze, wenn eine belastbare Obergrenze existiert.

Beispiel mit ausdrücklich fiktiven Werten:

- Aufnahme: 80 mg.
- Referenz: 100 mg.
- Fortschritt: 80 %.

Bei 120 mg gegenüber 100 mg:
- Fortschritt: 120 %.
- Über dem Referenzwert: +20 % bzw. +20 mg.
- Das bedeutet **nicht automatisch**, dass eine gesundheitlich relevante Obergrenze überschritten wurde.

## 4.2 Complete-Zustand

Ab 100 % kann die UI ein dezentes Häkchen oder Complete-Symbol darstellen, sofern der Referenzwert ein sinnvoller Ziel-/Orientierungswert für diese Darstellung ist.

Beschriftung und Erklärung müssen klarstellen:
- Das ist ein rechnerischer Vergleich der protokollierten Nahrungsaufnahme mit einem Referenzwert.
- Es ist kein medizinischer Befund.
- Es beweist weder die tatsächliche Aufnahme im Körper noch gefüllte Körperspeicher.
- Ein Prozentwert über 100 % ist nicht automatisch schädlich.

## 4.3 Unterschied zwischen Referenzwert und Obergrenze

Diese Werte müssen getrennt modelliert und dargestellt werden:

- empfohlene Zufuhr / Referenzwert;
- Schätzwert oder angemessene Zufuhr;
- Richtwert oder Bereich;
- tolerierbare obere Gesamtzufuhrmenge (UL), sofern verfügbar;
- ausdrücklich empfohlene Höchstmenge oder Begrenzung.

Die UI darf nicht jede Überschreitung eines Referenzwerts rot markieren. Eine Obergrenze darf nur angezeigt werden, wenn für den jeweiligen Nährstoff, die Altersgruppe und die Referenzgruppe eine belastbare Quelle existiert.

Bei Nährstoffen, deren Empfehlung als Bereich oder Prozent der Energie angegeben wird, muss die passende Darstellungslogik verwendet werden. Keine künstliche 100-%-Zielanzeige erzwingen.

## 4.4 Tagesansicht

- Summe der erfassten Nährstoffmengen dieses Tages.
- Vergleich mit dem passenden Tagesreferenzwert.
- Prozentanzeige.
- Complete-Markierung nach den oben genannten Regeln.
- Separate Obergrenzenanzeige, sofern vorhanden.

## 4.5 Wochenansicht

Standardansicht der Anwendung.

Anzeigen:
- Gesamte erfasste Nährstoffmenge in der Woche.
- Durchschnittliche Aufnahme pro vollständig erfasstem Tag.
- Referenzwert pro Tag.
- Prozentvergleich auf Basis des Tagesdurchschnitts.
- Anzahl vollständig erfasster Tage.
- Kennzeichnung, wenn die Woche noch nicht vollständig oder nur teilweise dokumentiert ist.

Wenn eine kumulative Wochenanzeige dargestellt wird, muss das Ziel transparent aus dem Tagesreferenzwert und der Anzahl der betrachteten Tage abgeleitet werden. Für Nährstoffe, bei denen eine solche Umrechnung nicht sinnvoll ist, wird nur der Durchschnitt bzw. eine erklärende Ansicht gezeigt.

## 4.6 Monatsansicht

- Gesamte erfasste Nährstoffmenge im ausgewählten Monat.
- Durchschnitt pro vollständig erfasstem Tag.
- Zahl der vollständig erfassten Tage.
- Vergleich des Tagesdurchschnitts mit dem Tagesreferenzwert.
- Monat als unvollständig markieren, solange die Datenerfassung nicht abgeschlossen ist.

Nicht erfasste Tage dürfen nicht stillschweigend als null Aufnahme behandelt werden.

## 4.7 Berechnungsformel

Für einen Datensatz mit Nährstoffwert pro 100 g:

`aufgenommene_menge = verzehrte_menge_g / 100 * nährstoffwert_pro_100g`

Für die prozentuale Deckung bei einem passenden numerischen Referenzwert:

`prozent = aufgenommene_menge / referenzwert * 100`

Für den Überschuss über den Referenzwert:

`überschuss_prozent = max(0, prozent - 100)`

Alle Formeln müssen mit Einheiten und Gültigkeitsbedingungen getestet werden. Keine Umrechnung zwischen inkompatiblen Einheiten.

---

# 5. Speicherfähigkeit von Nährstoffen

Die Speicherfähigkeit ist ein eigener, besonders wichtiger Datenbereich.

Nicht nur ein boolesches Feld `isStored` verwenden.

Jeder Nährstoff soll, soweit wissenschaftlich belegt, folgende Angaben enthalten:
- Speicherklassifikation.
- Speicherort(e).
- Speicherform.
- Grobe physiologische Bedeutung der Speicher.
- Bedeutung einer regelmäßigen Zufuhr.
- Besonderheiten bei Aufnahme, Transport und Ausscheidung.
- Quelle(n) und Evidenzqualität.

Vorgeschlagene Klassifikationen:
- `high`: relevante bzw. größere Körperspeicher.
- `limited`: begrenzte oder zeitlich eingeschränkte Speicher.
- `special`: spezielle Speicherform oder spezielles Speichersystem.
- `minimal`: nur geringe oder keine bedeutenden Speicher bekannt.
- `unknown`: Datenlage nicht ausreichend dokumentiert.

Diese Klassifikation ist ein Navigations- und Erklärungsinstrument, keine exakte medizinische Messgröße.

Die App darf aus dem Ernährungstagebuch **keine tatsächlichen Körperdepots** berechnen oder behaupten, diese zu kennen. Tagebuchdaten zeigen nur die geschätzte Aufnahme.

---

# 6. Mengen verständlich darstellen

Milligramm und Mikrogramm allein sind für viele Nutzer schwer vorstellbar. Deshalb sollen Lebensmittel- und Nährstoffseiten mehrere Mengenformen kombinieren.

## 6.1 Pflichtangaben

- Nährstoffmenge pro 100 g essbarem Anteil.
- Nährstoffmenge pro typischer Portion.
- Gramm bzw. Milliliter der Portion.
- Alltagsmaß, falls eine belastbare Umrechnung vorhanden ist.

Beispiele für Alltagsmaße:
- Stück (z. B. ein mittelgroßer Apfel).
- Handvoll.
- Esslöffel.
- Teelöffel.
- Glas.
- Tasse oder Schale.
- Typische Fleisch-/Fischportion.

## 6.2 Umrechnungsregeln

- Ein Esslöffel hat nicht für alle Lebensmittel dasselbe Gewicht.
- Portionsmaße brauchen lebensmittelspezifische Gramm- oder Milliliterwerte.
- Wo keine verlässliche Umrechnung bekannt ist, nur Gramm oder Milliliter anzeigen.
- Bei Obst und Gemüse gegebenenfalls Stückgröße und essbaren Anteil dokumentieren.
- Keine universellen Umrechnungsfaktoren erfinden.

## 6.3 Visualisierung

Neben Zahlen können kleine Illustrationen der Portion stehen: ein Löffel, eine Handvoll, ein Glas, ein Stück Obst oder eine typische Portion. Diese Visualisierungen dienen nur der Vorstellung und ersetzen keine Mengenangabe.

---

# 7. Regionalität und Herkunftsklassifizierung

Regionalität ist eines der zentralen Alleinstellungsmerkmale.

Ein Lebensmittel darf nicht nur ein einzelnes Feld wie `isEuropean` besitzen. Herkunft, Etablierung, Anbaubarkeit und tatsächliche Produktion sind unterschiedliche Eigenschaften.

## 7.1 Zu speichernde Eigenschaften

- Ursprüngliche geografische Herkunft.
- Heute etablierte Regionen.
- In Europa anbaubar bzw. haltbar.
- In Österreich anbaubar bzw. haltbar.
- Dokumentierte tatsächliche Produktionsländer.
- Dokumentierte tatsächliche Produktionsregionen.
- Wild vorkommend oder kultiviert/gezüchtet.
- Produktions- bzw. Anbauform.
- Saisonale Verfügbarkeit.
- Lagerfähigkeit.
- Quelle und Qualität der Herkunftsangabe.

Beispiel Tomate:
- Ursprüngliche Herkunft: Amerika, genauer historisch und botanisch zu belegen.
- In Europa etabliert: ja.
- In Österreich anbaubar: ja.
- Österreichische Produktion: je nach Produkt und Datensatz belegbar.

Beispiel Erdäpfel:
- Ursprüngliche Herkunft: Andenregion Südamerikas.
- Heute fest in Europa etabliert.
- In Österreich angebaut.

## 7.2 Europa-Modus

Zeigt Lebensmittel, die in europäischen Regionen heimisch, etabliert, anbaubar oder gezüchtet sind. Die jeweilige Eigenschaft wird sichtbar unterschieden.

## 7.3 Österreich-Modus

Ein Umschalter mit einem stilisierten Edelweiß-Symbol aktiviert den österreichischen Schwerpunkt.

Der Modus filtert:
- Lebensmittel und Produktionsregionen.
- österreichische Sorten und Nutztierrassen.
- Saisonzeiten.
- Lagerware.
- regionale Verfügbarkeit.
- Vorschläge im Dashboard und Lebensmittelkombinationen.

Der Österreich-Modus entfernt keine europäischen Daten aus der Datenbank. Er verändert nur die aktive Filter- und Darstellungsregion.

## 7.4 Nutztierrassen und Pflanzenvarietäten

Tierische Datensätze sollen bei Bedarf mit Rassen verknüpft werden, beispielsweise Fleckvieh, Braunvieh oder Pinzgauer Rind.

Pflanzliche Datensätze können mit Sorten oder Varietäten verknüpft werden.

Rassen- oder sortenspezifische Nährstoffwerte dürfen nur eingetragen werden, wenn eine passende Messung oder belastbare Quelle existiert. Andernfalls wird ein allgemeiner Lebensmittelwert genutzt und als solcher gekennzeichnet.

---

# 8. Datenmodell und Datenbank

## 8.1 Grundentscheidung

Die erste Version verwendet eine lokale relationale Datenstruktur auf Basis von **IndexedDB mit Dexie.js**.

Die Datenmodelle müssen normalisiert und über stabile IDs verknüpft sein. Keine große, unstrukturierte JSON-Datei als einzige Datenbank verwenden.

## 8.2 Kern-Tabellen

### `nutrients`

- `id`
- `slug`
- `name`
- `category`
- `description`
- `canonicalUnit`
- `referenceType`
- `isEssential` (nur wenn korrekt klassifizierbar)
- `createdAt`
- `updatedAt`

### `reference_values`

- `id`
- `nutrientId`
- `sourceId`
- `system` (z. B. DGE/ÖGE, EFSA)
- `ageMin`
- `ageMax`
- `referenceGroup`
- `value`
- `minValue`
- `maxValue`
- `unit`
- `referenceType` (Empfehlung, Schätzwert, angemessene Zufuhr, Richtwert, Bereich, UL usw.)
- `validFrom`
- `validTo`
- `notes`

### `foods`

- `id`
- `slug`
- `name`
- `foodGroup`
- `description`
- `speciesId` (optional)
- `varietyId` (optional)
- `defaultEdiblePortion`
- `dataQuality`
- `isDemoData`

### `food_composition`

- `id`
- `foodId`
- `nutrientId`
- `amount`
- `unit`
- `basisAmount` (normalerweise 100)
- `basisUnit` (normalerweise g)
- `ediblePart` (falls bekannt)
- `preparationState` (roh, gekocht, gebacken usw.)
- `sourceId`
- `measurementType` (analysiert, berechnet, Literaturwert usw.)
- `dataQuality`
- `notes`

### `food_preparations`

- `id`
- `foodId`
- `name`
- `preparationState`
- `description`
- `retentionFactorSourceId` (optional)

### `portions`

- `id`
- `foodId`
- `label`
- `gramValue` (optional)
- `milliliterValue` (optional)
- `pieceSize` (optional)
- `sourceId` (optional)
- `isApproximate`

### `species`

- `id`
- `name`
- `scientificName`
- `type` (plant, animal, fungus)

### `breeds_varieties`

- `id`
- `speciesId`
- `name`
- `kind` (breed, cultivar, variety)
- `originRegion`
- `description`
- `sourceId`

### `regionality`

- `id`
- `foodId`
- `originRegion`
- `establishedRegions`
- `cultivableRegions`
- `productionRegions`
- `productionMethod`
- `wildOrCultivated`
- `sourceId`
- `confidenceLevel`

### `seasons`

- `id`
- `foodId`
- `regionCode`
- `monthStart`
- `monthEnd`
- `availabilityType` (freshHarvest, stored, greenhouse, protectedCultivation)
- `sourceId`
- `notes`

### `nutrient_storage`

- `id`
- `nutrientId`
- `classification`
- `storageLocations`
- `storageForms`
- `regularIntakeNote`
- `explanation`
- `sourceIds`
- `evidenceQuality`

### `interactions`

- `id`
- `nutrientAId`
- `nutrientBId`
- `interactionType`
- `direction`
- `mechanism`
- `evidenceLevel`
- `sourceIds`

### `body_regions`

- `id`
- `slug`
- `name`
- `description`
- `svgRegionId`

### `body_functions`

- `id`
- `bodyRegionId`
- `name`
- `description`
- `sourceIds`

### `body_function_nutrients`

- `id`
- `bodyFunctionId`
- `nutrientId`
- `relationshipDescription`
- `evidenceLevel`
- `sourceIds`

### `sources`

- `id`
- `title`
- `publisher`
- `url`
- `publicationDate`
- `accessDate`
- `version`
- `license`
- `attributionText`
- `dataUsePermission`
- `notes`

### `diary_entries`

- `id`
- `date`
- `mealType`
- `foodId`
- `foodCompositionId` (if a specific preparation/composition was selected)
- `quantity`
- `unit`
- `quantityInGrams` (if convertible)
- `notes`
- `createdAt`
- `updatedAt`

### `diary_day_status`

- `date`
- `isComplete`
- `completionNote`

### `recipes`

- `id`
- `name`
- `description`
- `servings`
- `createdAt`
- `updatedAt`

### `recipe_items`

- `id`
- `recipeId`
- `foodId`
- `quantity`
- `unit`
- `quantityInGrams`

### `user_profile`

- `id`
- `ageYears` or age-group representation
- `referenceGroup`
- `weightKg` (optional)
- `regionMode`
- `preferredPeriod`
- `createdAt`
- `updatedAt`

## 8.3 Datenbankregeln

- Alle Beziehungen verwenden stabile IDs.
- Fehlende Werte sind `null`/nicht vorhanden, niemals automatisch `0`.
- Jede wissenschaftliche Angabe hat eine oder mehrere Quellen.
- Jede Quelle enthält nach Möglichkeit Lizenz- und Nutzungsinformationen.
- Nährstoffwerte müssen Einheit, Bezugsmenge und Zustand enthalten.
- Datensätze mit ungeprüften Werten werden als Entwurf oder Demo markiert.
- Datenbankänderungen erfolgen über versionierte Migrationen.
- Keine Datenquelle darf ungeprüft vollständig kopiert werden.

---

# 9. Technischer Stack und Systemarchitektur

## 9.1 Empfohlener Stack

- **React** für die Benutzeroberfläche.
- **TypeScript** für statische Typisierung.
- **Vite** für Entwicklungsserver und Build.
- **Tailwind CSS** für das Designsystem.
- **shadcn/ui** als Basis für ausgewählte UI-Komponenten, angepasst an das eigene Design.
- **Dexie.js** als komfortable IndexedDB-Schicht.
- **Recharts** für Diagramme und Datenvisualisierungen.
- **SVG** für den interaktiven Körperatlas und eigene Illustrationskomponenten.
- **vite-plugin-pwa / Service Worker** für Installation und Offline-Caching.
- **Zod** für Datenvalidierung.
- **Vitest** für Unit- und Integrationstests.
- **Playwright** für ausgewählte Ende-zu-Ende-Tests.
- **Lucide Icons** für schlichte UI-Icons.
- Dezente CSS-Animationen oder eine leichte Motion-Bibliothek für gezielte Übergänge.

Der Stack ist eine Empfehlung. Falls das vorhandene Builder-Umfeld einzelne Technologien nicht unterstützt, darf eine technisch gleichwertige Alternative verwendet werden. Die lokale Datenhaltung und Offline-Fähigkeit bleiben Pflicht.

## 9.2 Architekturprinzip

Modularer Monolith: eine Anwendung, eine lokale Datenbank und klar getrennte Funktionsmodule. Kein Microservice-Aufbau und kein Backend in Version 1.

Schichten:

1. UI / Presentation: Seiten, Komponenten, Navigation, Diagramme.
2. Feature-Module: Dashboard, Atlas, Kalender, Körperatlas, Tagebuch usw.
3. Domain / Business Logic: Nährstoffberechnung, Referenzwertauflösung, Regionalfilter und Zeitaggregation.
4. Data Access: Dexie-Repositories und Datenvalidierung.
5. Persistence: IndexedDB und lokale statische Seed-Daten.
6. Offline Layer: Service Worker und lokal ausgelieferte Assets.

Die UI darf Berechnungen nicht selbst an vielen Stellen duplizieren. Sie ruft zentrale Funktionen der Domain-Schicht auf.

## 9.3 Vorgeschlagene Projektstruktur

```text
european-nutrition-atlas/
├── public/
│   ├── icons/
│   ├── illustrations/
│   ├── images/
│   └── manifest.webmanifest
├── src/
│   ├── app/
│   │   ├── router/
│   │   ├── providers/
│   │   └── layout/
│   ├── components/
│   │   ├── ui/
│   │   ├── charts/
│   │   ├── food/
│   │   ├── nutrients/
│   │   └── illustrations/
│   ├── features/
│   │   ├── dashboard/
│   │   ├── nutrients/
│   │   ├── foods/
│   │   ├── seasons/
│   │   ├── combinations/
│   │   ├── body-atlas/
│   │   ├── diary/
│   │   ├── nutrition-knowledge/
│   │   ├── library/
│   │   └── settings/
│   ├── core/
│   │   ├── nutrition-engine/
│   │   ├── reference-values/
│   │   ├── storage-model/
│   │   ├── regionality/
│   │   ├── periods/
│   │   └── validation/
│   ├── database/
│   │   ├── schema/
│   │   ├── migrations/
│   │   ├── repositories/
│   │   └── seed/
│   ├── data/
│   │   ├── nutrients/
│   │   ├── foods/
│   │   ├── reference-values/
│   │   ├── sources/
│   │   └── seasons/
│   ├── hooks/
│   ├── stores/
│   ├── types/
│   └── styles/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
├── package.json
├── vite.config.ts
└── README.md
```

---

# 10. Designsystem und Illustrationssprache

## 10.1 Gewünschte Stilrichtung

Eine einheitliche, originale handgezeichnete Cartoon-Illustrationssprache mit:
- lockeren, sichtbaren Tusche- bzw. Bleistiftkonturen;
- transparenten Wasserfarbenflächen und weichen Farbverläufen;
- lebendigen, leicht überzeichneten, aber klar erkennbaren Pflanzen, Tieren, Organen und Lebensmitteln;
- dynamischen, humorvollen und energiegeladenen Kompositionen;
- kleinen handgezeichneten Details;
- einem wiedererkennbaren Look über alle Seiten hinweg.

Die gewünschte Atmosphäre darf an die Energie illustrativer Werbezeichnungen erinnern, soll aber eine eigenständige Bildsprache sein. Keine Red-Bull-Logos, Markenfiguren, konkreten Werbemotive oder kopierten geschützten Gestaltungselemente übernehmen.

**Wichtig:** Alle größeren Illustrationen müssen wie aus derselben visuellen Welt stammen. Nicht pro Seite einen völlig anderen Bildstil verwenden.

## 10.2 Icons

UI-Icons sind ausdrücklich vom Illustrationsstil ausgenommen. Sie sollen schlicht, klar und einheitlich sein, beispielsweise Lucide-Icons. Keine handgezeichneten Illustrationen als Ersatz für jedes kleine UI-Icon.

## 10.3 Farbpalette

Vorgeschlagene Startpalette:
- Waldgrün: `#244B38`
- Naturcreme: `#F3EFE3`
- Ocker: `#B88A49`
- Salbeigrün: `#758B78`

Weitere neutrale Farben dürfen ergänzt werden. Farbrollen zentral als Design-Tokens definieren. Keine zufälligen Einzel-Farben über die Anwendung verteilen.

## 10.4 Typografie

Vorgeschlagen:
- Inter für UI, Tabellen und längere Informationstexte.
- Source Serif 4 für ausgewählte Überschriften oder redaktionelle Akzente.

Schriftdateien lokal mit der App ausliefern und Lizenzbedingungen beachten. Falls keine lokalen Schriftdateien verfügbar sind, System-Fallbacks verwenden, statt externe Font-Dienste zur Laufzeit aufzurufen.

## 10.5 Layout und Informationsdichte

- Jede Hauptfunktion erhält eine eigene Seite.
- Linke Sidebar auf Desktop.
- Kompaktes mobiles Navigationsmenü.
- Große, klare Seitentitel.
- Karten nur dort, wo sie Informationen sinnvoll gruppieren.
- Zusatzinformationen, Quellen, Methodik und Detailerklärungen über Accordion-/Disclosure-Elemente einklappbar.
- Tabellen nur für tatsächliche Vergleiche und strukturierte Daten.
- Keine endlosen Dashboard-Seiten.
- Such- und Filterfunktionen gut sichtbar, aber nicht dominant.
- Einheitliche Abstände, Radien, Linien und Typografiestufen.

## 10.6 Animationen

Subtile, kurze Animationen einsetzen für:
- Seitenwechsel bzw. Inhaltsübergänge.
- Ein- und Ausklappen von Zusatzinformationen.
- Fortschrittsanzeigen.
- Wechsel zwischen Europa und Österreich.
- Auswahl eines Körperbereichs.
- Hinzufügen eines Tagebucheintrags.

Animationen sollen ruhig, kurz und funktional sein. Keine dauernd pulsierenden Elemente, übertriebenen Partikel, langen Ladeeffekte oder gamifizierten Belohnungsanimationen.

## 10.7 Was das Design ausdrücklich vermeiden soll

- Typische Fitness-App-Optik.
- Kalorienring- und Schrittzähler-Ästhetik.
- Aggressive rote Warn-Dashboards.
- Übertriebene Neonfarben.
- Beliebige Stockfotos als Ersatz für eine eigene visuelle Sprache.
- Überladene Startseite.
- Zu viele gleichzeitig sichtbare Erklärtexte.
- Übertriebene Gamification.

---

# 11. Profile, Referenzwerte und verantwortungsvolle Darstellung

Die App ist ein Informations- und Schätzsystem, keine medizinische Diagnostik.

## 11.1 Profilfelder

- Alter oder Altersgruppe.
- Referenzgruppe, die zur Auswahl der wissenschaftlichen Referenzwerte benötigt wird.
- Körpergewicht optional.
- Region.

Die Anwendung soll keine sensiblen personenbezogenen Angaben unnötig erheben. Alter in Jahren oder einer Altersgruppe reicht aus; ein Geburtsdatum ist nicht erforderlich.

## 11.2 Referenzwert-Auswahl

Die Referenzwerte sollen aus einer versionierten, quellenbasierten Tabelle kommen. Die Auswahl erfolgt nach dem vom jeweiligen Referenzsystem tatsächlich geforderten Kriterien.

Nicht jeder Nährstoff ist vom Geschlecht oder Körpergewicht abhängig. Die Anwendung darf keine pauschale Berechnung erfinden.

Für Kinder und Jugendliche müssen passende altersabhängige Referenzwerte verwendet werden. Die Oberfläche darf keine restriktiven Ernährungsziele, Gewichtsziele oder medizinischen Schlussfolgerungen aus den Daten ableiten.

## 11.3 Ernährungsdaten richtig interpretieren

- Die App berechnet geschätzte Nahrungsaufnahme, nicht die tatsächliche Resorption.
- Die App misst keine körpereigenen Speicher.
- Referenzwerte sind populationsbezogene Orientierungswerte und kein persönlicher medizinischer Messwert.
- Überschreiten eines Referenzwerts ist nicht gleichbedeutend mit einer Überschreitung einer sicheren Obergrenze.
- Lücken im Tagebuch können das Ergebnis stark beeinflussen.
- Datenqualität und Vollständigkeit müssen sichtbar sein.

---

# 12. Quellen, Datenimport und wissenschaftliche Datenqualität

## 12.1 Mögliche Ausgangsquellen

Diese Quellen sind Startpunkte für Recherche und Datenbeschaffung, keine automatische Erlaubnis zum vollständigen Kopieren ihrer Daten:

- DGE/ÖGE-Referenzwerte für Nährstoffzufuhr: https://www.dge.de/wissenschaft/referenzwerte/
- DGE/ÖGE-Referenzwerte-Tool: https://www.dge.de/wissenschaft/referenzwerte-tool/
- EFSA: https://www.efsa.europa.eu/
- EuroFIR Food Composition Databases: https://www.eurofir.org/food-information/food-composition-databases/
- EuroFIR FoodEXplorer: https://www.eurofir.org/our-tools/foodexplorer/
- AGES: https://www.ages.at/
- Open Food Facts API: https://openfoodfacts.github.io/documentation/docs/Product-Opener/api/

## 12.2 Datenquellen richtig nutzen

Vor jedem Import prüfen:
- Ist der Datensatz öffentlich zugänglich?
- Ist die Nutzung in einer lokalen Anwendung erlaubt?
- Darf der Datensatz verändert oder weiterverteilt werden?
- Muss eine bestimmte Attribution erfolgen?
- Gilt eine Share-Alike- oder andere Weitergabepflicht?
- Sind Bilder separat lizenziert?
- Ist die Datenbank vollständig oder nur für bestimmte Nährstoffe geeignet?

Open Food Facts kann als ergänzende Quelle für verpackte Produkte geprüft werden, sollte aber nicht die wissenschaftliche Hauptquelle für frische regionale Lebensmittel sein.

EuroFIR kann für europäische Zusammensetzungsdaten relevant sein. Zugriff, Exportmöglichkeiten und Nutzungsrechte sind je Datenbank und Mitgliedschaft zu prüfen.

DGE/ÖGE- und EFSA-Referenzwerte müssen fachlich korrekt übertragen werden. Keine geschützten Inhalte oder Tabellen unzulässig kopieren.

## 12.3 Datenqualitätsstufen

Vorgeschlagene Stufen:
- `verified`: durch eine belastbare Quelle geprüft.
- `official_dataset`: direkt aus einer geeigneten offiziellen Datenquelle übernommen, Lizenz dokumentiert.
- `literature`: aus wissenschaftlicher Literatur übernommen.
- `estimated`: berechnet oder geschätzt, Methode dokumentiert.
- `incomplete`: ein oder mehrere relevante Werte fehlen.
- `demo`: nur für UI-Tests, nicht als echte Empfehlung.

Jede Anzeige muss transparent machen, wenn ein Datensatz unvollständig oder geschätzt ist.

## 12.4 Quellenpflege

Jeder Quellen-Datensatz enthält mindestens Titel, Herausgeber, URL, Abrufdatum, Version bzw. Veröffentlichungsdatum und Lizenz-/Nutzungshinweise, soweit bekannt.

Ändert sich ein Referenzwert, soll ein neuer versionierter Eintrag angelegt werden. Ältere Werte nicht unbemerkt überschreiben, wenn dadurch vorhandene Tagebuch-Auswertungen unverständlich würden.

---

# 13. Offline-Funktion und lokale Datenspeicherung

Die erste Version ist eine lokale PWA.

Pflichtanforderungen:
- App-Shell wird über einen Service Worker gecacht.
- JavaScript, CSS, Icons, Illustrationen, Schriftdateien und benötigte Daten sind lokal verfügbar.
- Keine zwingenden externen API-Aufrufe zur Laufzeit.
- IndexedDB speichert Profil, Tagebuch, Datenbankänderungen und Nutzerdaten.
- Die Anwendung funktioniert nach erfolgreicher Installation und initialem Laden ohne Internet.
- Ein Status zeigt an, ob die App offline ist.
- Nutzer können lokale Daten exportieren und wieder importieren.
- Datenbankschema wird versioniert und migriert.

## 13.1 Datensicherung

- Manueller vollständiger JSON-Export.
- JSON-Import mit Validierung und Konfliktprüfung.
- CSV-Export des Tagebuchs.
- Vor Import eine Vorschau und Bestätigung anzeigen.
- Fehlerhafte Backups nicht stillschweigend teilweise importieren.

## 13.2 Datenschutz

- Keine Cloud-Synchronisierung in Version 1.
- Keine externen Analytics.
- Keine Tracking-Pixel.
- Keine unnötigen Netzwerkaufrufe.
- Lokale Daten klar als lokal gespeichert kennzeichnen.
- Hinweis: Browserdaten können bei manueller Löschung oder Speicherproblemen verloren gehen; Nutzer sollen regelmäßig exportieren.

---

# 14. Empfohlene Meilensteine und kleinschrittige Umsetzung

Der Builder soll diese Reihenfolge einhalten. Innerhalb jedes Meilensteins werden die Aufgaben in kleine Einzelschritte zerlegt. Nach jedem Meilenstein wird angehalten und berichtet.

## M0 – Repository verstehen und Plan erstellen

1. Vorhandene Dateien und Paketkonfiguration untersuchen.
2. Bestehende Anwendung starten und Build prüfen, falls vorhanden.
3. Vorhandene Funktionen dokumentieren.
4. Abweichungen zwischen vorhandenem Projekt und dieser Spezifikation notieren.
5. Konkreten Umsetzungsplan aus den folgenden Meilensteinen erstellen.
6. Noch keine großen Änderungen durchführen.

**Abnahmekriterium:** Der Agent kann den aktuellen Projektzustand und den nächsten kleinen Implementierungsschritt benennen.

## M1 – Fundament und Designsystem

1. Vite-/React-/TypeScript-Grundstruktur einrichten oder vorhandene Struktur prüfen.
2. Routing einrichten.
3. Globale Styles und Design-Tokens anlegen.
4. Typografie lokal bzw. mit Fallbacks einrichten.
5. Sidebar und Hauptlayout entwickeln.
6. Mobile Navigation ergänzen.
7. Komponenten für Accordion, Tabs, Karten, Buttons, Suchfeld und Filter erstellen.
8. Design-Grundregeln und Komponenten in einer internen UI-Dokumentation festhalten.
9. Erste Illustrations-Platzhalter im vereinbarten Stil einbauen.
10. Jede Hauptseite als leere, sauber navigierbare Seite anlegen.

**Abnahmekriterium:** Die komplette Navigation funktioniert. Alle Seiten besitzen ein einheitliches Grundlayout. Noch keine erfundenen Daten oder Pseudofunktionen.

## M2 – Datenbank und Datenmodell

1. Dexie einrichten.
2. Erste Datenbankschemata definieren.
3. Migrationen und Versionsverwaltung einrichten.
4. TypeScript-Typen für alle Kernentitäten erstellen.
5. Zod-Schemas für importierte und eingegebene Daten erstellen.
6. Repository-Schicht für Lesen, Schreiben, Aktualisieren und Löschen entwickeln.
7. Datenbankinitialisierung umsetzen.
8. Seed-Mechanismus für klar gekennzeichnete Testdaten erstellen.
9. Tests für Datenbankoperationen schreiben.
10. Export-/Import-Grundgerüst vorbereiten.

**Abnahmekriterium:** Testdaten können lokal angelegt, gelesen, geändert und gelöscht werden. Nach einem Neustart bleiben sie erhalten.

## M3 – Quellen- und Referenzwertsystem

1. Source-Modell implementieren.
2. Lizenz- und Attributionsfelder ergänzen.
3. Referenzwert-Modell implementieren.
4. Altersgruppen und Referenzgruppen modellieren.
5. Unterschiedliche Referenzwert-Typen modellieren.
6. Obergrenzen getrennt von Empfehlungen speichern.
7. Versionierung und Gültigkeitszeiträume einrichten.
8. Datenimport nur für tatsächlich verifizierte Werte ermöglichen.
9. Unvollständige Datensätze sichtbar kennzeichnen.
10. Tests für Auswahl des passenden Referenzwerts schreiben.

**Abnahmekriterium:** Für ein Profil kann der korrekte, verfügbare und versionierte Referenzwert ausgewählt werden. Nicht vorhandene Werte werden als fehlend angezeigt.

## M4 – Nährstoffatlas

1. Nährstoffkategorien als Navigation umsetzen.
2. Nährstoffsuche hinzufügen.
3. Nährstoffübersichtsseite erstellen.
4. Nährstoff-Detailseite als wiederverwendbare Vorlage erstellen.
5. Referenzwert-Abschnitt einbinden.
6. Speicherfähigkeits-Abschnitt einbinden.
7. Lebensmittelquellen verknüpfen.
8. Wechselwirkungen einbinden.
9. Quellen und Datenqualität aufklappbar darstellen.
10. Beispielinhalte nur als Demo kennzeichnen, bis echte geprüfte Daten importiert sind.

**Abnahmekriterium:** Ein Nährstoff lässt sich öffnen und alle zugehörigen Daten werden aus der Datenbank geladen.

## M5 – Lebensmittelatlas und Regionalität

1. Lebensmittelkategorien anlegen.
2. Lebensmittel-Suche und Filter entwickeln.
3. Lebensmittel-Detailseite erstellen.
4. Nährstoffzusammensetzung verknüpfen.
5. Portionsmodell einbinden.
6. Zubereitungszustände unterstützen.
7. Pflanzenarten, Tierarten, Sorten und Rassen modellieren.
8. Herkunfts- und Regionalitätsfelder einbinden.
9. Europa-Modus implementieren.
10. Österreich-Modus mit Edelweiß-Symbol implementieren.
11. Regionale Filter auf alle relevanten Lebensmittelansichten anwenden.
12. Tests für Regionalfilter schreiben.

**Abnahmekriterium:** Ein Lebensmittel kann mit Herkunft, Produktion, Nährstoffwerten, Portionen und Quellen angezeigt werden. Europa- und Österreich-Modus funktionieren konsistent.

## M6 – Saisonkalender

1. Monatsnavigation entwickeln.
2. Saison-Datenmodell anbinden.
3. Filter für Lebensmittelgruppen erstellen.
4. Frische Ernte und Lagerware unterscheiden.
5. Freiland und geschützten Anbau unterscheiden, wenn Daten vorhanden sind.
6. Europa-/Österreich-Filter anbinden.
7. Detailinformationen aufklappbar darstellen.
8. Leere oder fehlende Saisoninformationen korrekt behandeln.
9. Tests für Monats- und Regionsfilter erstellen.

**Abnahmekriterium:** Der Kalender zeigt für eine gewählte Region und einen Monat nur belegte Verfügbarkeitsinformationen.

## M7 – Nutrition Engine und Zeitaggregation

1. Einheitenmodell und Einheitenkonvertierung festlegen.
2. Berechnung pro Lebensmittelmenge implementieren.
3. Essbaren Anteil berücksichtigen, falls Daten vorliegen.
4. Zubereitungszustände berücksichtigen.
5. Summe von Nährstoffmengen über Mahlzeiten berechnen.
6. Passenden Referenzwert aus dem Profil auswählen.
7. Tages-Prozent berechnen.
8. Wochenaggregation implementieren.
9. Monatsaggregation implementieren.
10. Vollständige und unvollständige Tage berücksichtigen.
11. Referenzwert und Obergrenze getrennt berechnen.
12. Complete-Zustand und Überschussanzeige implementieren.
13. Sonderfälle wie Wertebereiche, Schätzwerte und Prozent der Energie behandeln.
14. Umfangreiche Unit-Tests mit bekannten Testfällen schreiben.

**Abnahmekriterium:** Die Rechenergebnisse sind nachvollziehbar und getestet. Unterschiedliche Einheiten werden nicht vermischt. Unvollständige Tage verfälschen Durchschnittswerte nicht stillschweigend.

## M8 – Ernährungstagebuch

1. Tagesansicht erstellen.
2. Mahlzeiten-Gruppen anlegen.
3. Lebensmittel-Suche aus dem Lebensmittelatlas verwenden.
4. Menge und Portion auswählen.
5. Einträge speichern, bearbeiten und löschen.
6. Häufig verwendete Lebensmittel ergänzen.
7. Tag als vollständig erfasst markieren.
8. Tagesauswertung einbinden.
9. Wochen- und Monatsauswertung einbinden.
10. Nährstoffkarten und Complete-Anzeigen einbinden.
11. Export des Tagebuchs ergänzen.
12. Ende-zu-Ende-Test für einen vollständigen Eintrag erstellen.

**Abnahmekriterium:** Ein eingetragenes Lebensmittel aktualisiert die korrekten Nährstoffwerte in Tages-, Wochen- und Monatsansicht.

## M9 – Körperatlas und Nährstoffkombinationen

1. Eigene SVG-Körperillustration erstellen oder erstellen lassen.
2. Körperregionen als anklickbare SVG-Bereiche anlegen.
3. Auswahlzustand und Detailpanel entwickeln.
4. Körperfunktionen aus Datenbank laden.
5. Nährstoffe mit Körperfunktionen verknüpfen.
6. Lebensmittelquellen aus diesen Nährstoffen anzeigen.
7. Interaktionsmodell für Nährstoffkombinationen implementieren.
8. Evidenzgrad und Erklärungen einblenden.
9. Mahlzeiten-Builder entwickeln.
10. Nährstoffsummen des Mahlzeiten-Builders über die Nutrition Engine berechnen.

**Abnahmekriterium:** Ein Nutzer kann von einem Körperbereich zu einer Funktion, einem Nährstoff und passenden Lebensmitteln navigieren. Der Mahlzeiten-Builder verwendet dieselbe Berechnungslogik wie das Tagebuch.

## M10 – Ernährungswissen und Wissensbibliothek

1. Wissensseiten-Struktur anlegen.
2. Zucker und freie Zucker darstellen.
3. Gesättigte Fettsäuren darstellen.
4. Transfettsäuren darstellen.
5. Natrium und Salz darstellen.
6. Lebensmittelgruppen als mögliche Quellen verknüpfen.
7. Tatsächliche Produktzutaten von allgemeinen möglichen Quellen unterscheiden.
8. Quellen und Erklärungen einbinden.
9. Glossar erstellen.
10. Methodikseite für Referenzwerte und Berechnungen erstellen.

**Abnahmekriterium:** Jede Gesundheits- bzw. Risikoinformation hat eine nachvollziehbare Quelle und differenziert zwischen allgemeinen möglichen Quellen und tatsächlich nachgewiesenen Produktinhalten.

## M11 – PWA, Offline-Betrieb und Backup

1. PWA-Manifest erstellen.
2. App-Icons einbinden.
3. Service Worker einrichten.
4. App-Shell cachen.
5. Daten- und Bildressourcen lokal bereitstellen.
6. Offline-Status anzeigen.
7. Anwendung ohne Internet starten und testen.
8. JSON-Export vollständig implementieren.
9. JSON-Import mit Validierung und Konfliktprüfung implementieren.
10. CSV-Export für Tagebucheinträge ergänzen.
11. Datenschutz- und Backup-Hinweise ergänzen.

**Abnahmekriterium:** Nach Erstinstallation kann die Anwendung ohne Internetverbindung verwendet werden. Lokale Daten bleiben nach Neustart erhalten und können exportiert sowie wieder importiert werden.

## M12 – Qualitätssicherung und Release

1. Alle Unit-Tests ausführen.
2. Integrationstests ausführen.
3. Hauptabläufe mit Playwright prüfen.
4. Build und TypeScript-Prüfung ausführen.
5. Fehlende oder kaputte Verknüpfungen prüfen.
6. Suche und Filter auf realen Seed-Daten prüfen.
7. Fehlerhafte Einheiten und leere Werte prüfen.
8. Offline-Nutzung praktisch testen.
9. Datenexport und -import praktisch testen.
10. Beispiel-Daten klar markieren.
11. README mit Installation, Entwicklung und Backup-Anleitung erstellen.
12. Release-Notizen und bekannte Grenzen dokumentieren.

**Abnahmekriterium:** Alle Kernabläufe funktionieren, Berechnungen sind getestet, Offline-Nutzung ist bestätigt und bekannte Datenlücken sind dokumentiert.

---

# 15. Teststrategie

## 15.1 Berechnungstests

Mindestens folgende Fälle testen:
- 100 g Lebensmittel mit Referenzwert in mg.
- 150 g Lebensmittel mit 20 mg/100 g ergibt 30 mg.
- Umrechnung von g zu mg und mg zu µg.
- Portionen mit lebensmittelspezifischem Grammgewicht.
- Fehlende Nährstoffwerte werden als unbekannt behandelt.
- Nullwert bleibt von fehlendem Wert unterscheidbar.
- Rohes und gekochtes Lebensmittel werden nicht verwechselt.
- Tagesaggregation aus mehreren Mahlzeiten.
- Wochenmittel nur aus vollständig erfassten Tagen.
- Monatsmittel mit teilweise erfassten Tagen.
- Referenzwert passend zu Alter und Referenzgruppe.
- Obergrenze getrennt vom Referenzwert.
- Bereichsreferenz statt künstlicher 100-%-Zahl.

## 15.2 Funktionstests

- Region Europa auswählen.
- Region Österreich auswählen.
- Suchergebnisse nach Region filtern.
- Lebensmittel-Detailseite öffnen.
- Nährstoff-Detailseite öffnen.
- Körperbereich anklicken.
- Nährstoff aus Körperfunktion öffnen.
- Lebensmittel ins Tagebuch eintragen.
- Tagebuch-Eintrag bearbeiten und löschen.
- Zeitraum wechseln.
- Tag als vollständig markieren.
- Backup exportieren und wieder importieren.
- Offline-Modus starten.

## 15.3 Visuelle Prüfung

- Keine überfüllten Seiten.
- Zusatzinformationen standardmäßig sinnvoll einklappen.
- Alle Illustrationen folgen derselben Bildsprache.
- Icons bleiben schlicht.
- Animationen bleiben subtil.
- Keine typischen Fitness-Tracker-Muster.
- Keine unpassenden Demo-Werte ohne Kennzeichnung.

---

# 16. Erste Datenmenge und Inhaltsstrategie

Für die erste brauchbare Version ist eine kuratierte Startmenge sinnvoll. Als Zielgröße können zunächst ungefähr 50–100 gut dokumentierte Lebensmittel dienen. Das ist eine Planungsgröße, keine Pflicht, fehlende Datensätze künstlich aufzufüllen.

Lebensmittel nach regionaler Relevanz und ernährungsphysiologischem Informationswert auswählen:
- österreichische und europäische Gemüsearten;
- Obst und Beeren;
- Getreide und Hülsenfrüchte;
- Nüsse und Samen;
- heimische bzw. etablierte Fischarten;
- Milchprodukte und Eier;
- Rind, Schwein, Schaf, Ziege und Geflügel mit europäischen Rassen, soweit passende Quellen existieren;
- Pilze und Kräuter.

Wichtig ist nicht die reine Anzahl, sondern die Datenqualität. Lieber 60 nachvollziehbare Datensätze als 500 lückenhafte oder erfundene.

Bei jedem Datensatz sichtbar machen:
- Welche Nährstoffe sind vorhanden?
- Welche Werte fehlen?
- Welche Quelle wurde verwendet?
- Für welchen Zustand gilt der Wert?
- Welche Portionsumrechnung ist belegt?

---

# 17. Technische und fachliche Risiken

Der Builder soll folgende Risiken aktiv berücksichtigen:

1. **Unvollständige Nährstoffdaten:** Nicht jedes Lebensmittel hat Messwerte für alle Vitamine und Mineralstoffe.
2. **Unterschiedliche Datenbanken:** Nährstoffdefinitionen, Einheiten, Lebensmittelklassifikationen und Messmethoden können voneinander abweichen.
3. **Zubereitung:** Kochen, Backen und andere Zubereitungen verändern Nährstoffgehalte. Keine pauschalen Retentionsfaktoren erfinden.
4. **Portionsgrößen:** Haushaltsmaße sind lebensmittelspezifisch.
5. **Referenzwerte:** Unterschiedliche Referenzsysteme können unterschiedliche Werte und Definitionen haben.
6. **Körperdepots:** Sie können nicht aus protokollierter Nahrungsaufnahme gemessen werden.
7. **Zeitaggregation:** Wochen- und Monatswerte sind nicht für jeden Nährstoff als einfacher kumulativer Sollwert geeignet.
8. **Regionalität:** Ursprüngliche Herkunft ist nicht dasselbe wie heutige Verfügbarkeit oder Produktion.
9. **Rassen und Sorten:** Keine spezifischen Nährstoffunterschiede ohne Messwerte behaupten.
10. **Lizenzen:** Datenbank- und Bildrechte müssen vor Übernahme geprüft werden.
11. **Offline-Betrieb:** Alle benötigten Dateien müssen lokal verfügbar sein.
12. **PWA-Datenverlust:** Browserdaten können gelöscht werden; Backup ist daher notwendig.

---

# 18. Endgültige Produktdefinition

Der European Nutrition Atlas soll eine eigenständige, lokal nutzbare und wissenschaftlich nachvollziehbare Ernährungs-Wissensplattform werden.

Er verbindet:
- Nährstoffkunde;
- Lebensmittelkunde;
- europäische und österreichische Regionalität;
- Landwirtschaft, Pflanzenarten und Nutztierrassen;
- Saisonalität;
- Nährstoffspeicherung im Körper;
- biologische Körperfunktionen;
- sinnvolle Lebensmittelkombinationen;
- ein persönliches Ernährungstagebuch;
- verständliche Datenvisualisierung.

Das Design ist eine eigenständige, handgezeichnete Cartoon- und Wasserfarbenwelt mit einer modernen, übersichtlichen Dashboard-Struktur. Die Anwendung soll wie ein interaktiver wissenschaftlicher Naturatlas wirken – nicht wie eine Fitness- oder Diät-App.

**Der wichtigste technische Anspruch:** Alle Bereiche verwenden dasselbe geprüfte Datenfundament. Ein Lebensmittel, das im Tagebuch eingetragen wird, muss dieselben Nährstoffdaten verwenden wie seine Detailseite, die Nährstoffsuche, der Körperatlas und der Mahlzeiten-Builder.

**Der wichtigste Entwicklungsanspruch:** Schritt für Schritt bauen, jeden Schritt testen, Datenqualität ernst nehmen und erst nach erfolgreichem Abschluss eines Meilensteins mit dem nächsten beginnen.

---

# 19. Abschlussanweisung an den Builder-Agenten

Beginne mit **M0 – Repository verstehen und Plan erstellen**.

Implementiere nicht sofort das komplette Produkt. Lies diese Spezifikation, untersuche die Projektumgebung und nenne anschließend:

1. den aktuellen Projektzustand;
2. die vorhandenen Technologien;
3. mögliche technische Konflikte;
4. den vorgeschlagenen Plan für M1;
5. den kleinsten ersten Implementierungsschritt.

Warte danach auf die Freigabe für M1. Halte während der gesamten Entwicklung die oben definierte kleinschrittige Arbeitsweise ein.
