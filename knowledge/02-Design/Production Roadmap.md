---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, phase2]
---
# Production Roadmap

[[Master Game Design Document]] · [[Vertical Slice Specification]] · [[Risk Register]] · [[Testing Strategy]]

**Planungsstand.** Keine Aufgabe ist als implementiert markiert. Erst ein Entwicklungsauftrag eröffnet die Umsetzung. P0 bedeutet Voraussetzung für einen sicheren Test, P1 gehört zur vollständigen ersten Reise, P2 bleibt außerhalb des Slice. Kennungen B01 bis B22 bezeichnen Aufgaben. Reihenfolge folgt Abhängigkeiten. Keine Aufwandsschätzung ohne Team- und Geräteannahmen.

## Priorisierter Backlog

| ID | Prio | Verantwortung und Aufgabe | Nach | Abnahmekriterium |
| --- | --- | --- | --- | --- |
| B01 | P0 | Produkt · Zielgruppe und Testvertrag | – | Projektleitung bestätigt Scope, Verantwortliche, Geräte, Testzugang und Ausschlüsse schriftlich |
| B02 | P0 | Redaktion · Namen, Quellen, Darstellungsgrenzen | B01 | K01–K04 für die drei Figuren und den Hafen protokolliert. Keine unfreigegebene Vorlage im Testmaterial |
| B03 | P0 | UX · Papierprobe des Hafens | B01 | Drei Rollen zeigen Gefahr und Ausgang ohne Farbe, erklären beide Frachtfolgen, dokumentierte Korrekturen |
| B04 | P0 | Infrastruktur · isolierte Arbeitskopie und Versionsweg | B01 | Ziel bestätigt, rücksetzbarer Stand und Rojo-Zuordnung geprüft. Lokale Prüfungen ohne Cloud-Schlüssel wiederholbar |
| B05 | P0 | Engineering · Datenvertrag und Simulator | B04 | Altes, beschädigtes und neueres Profil sowie konkurrierende Sitzungen mit synthetischen Daten geprüft, QA10–QA12 und QA14 |
| B06 | P0 | Netzwerk · Sitzung und Nachrichten | B04 | Vier Teilnehmer, doppelte Eingabe und alte Revision führen zu einem gültigen Zustand je Aktion |
| B07 | P0 | Kampf · Grundhandlungen und Kamera | B03, B06 | Block der Dreierfolge verursacht 9,5 Schaden. Keine negative Ausdauer. Treffer ohne Animationsmarker reproduzierbar |
| B08 | P0 | Welt · begehbare Glasreede als grobes Raummodell | B02, B03, B04 | Hof, Steg, Winde, drei Stände und Rückweg zu Fuß ohne Figurenfähigkeit erreichbar |
| B09 | P0 | UX · HUD und Eingabekontexte | B03, B07 | Tastatur, Gamepad und Touch wechseln ohne Geistereingabe. QA13, Schriftvergrößerung und Abbruch erreichbar |
| B10 | P0 | Systeme · Zonen, Revisionen und neutrale Linse | B06, B07, B08 | QA04–QA08 und QA18 bestehen mit R01 und R02, Ausgänge auf Einstiegsgerät sichtbar |
| B11 | P0 | Technik · frühe Lastprobe | B09, B10 | Messprotokoll für vier Teilnehmende, acht simulierte Gegner, zwei Zonen und 250 ms RTT. Bei verfehlter Restwarnung Überarbeitung vor Ausbau |
| B12 | P1 | Figuren · drei vollständige Kits und R03 | B10, B11 | Alle Passiven, A/B und Entfaltungen mit korrektem Gegenmittel vorgeführt. Blockierter Zielort verbraucht keinen Wechsel |
| B13 | P1 | Progression · Lernhof und neun Bäume | B05, B09, B12 | 27 Knoten und 18 Endkombinationen erreichbar. Erstattung, Vorschuss und Rückkehr nach Übung bestehen |
| B14 | P1 | Gegner · Spulenkäfer und Segelläufer | B07, B08 | Beide einzeln und zusammen solo mit jeder Figur besiegbar. Kein Schaden durch Wände |
| B15 | P1 | Narrative · Votum und Werkzeugfolge | B08, B09, B14 | Beide Pfade, erneutes Unentschieden und Ausfall eines Trägers enden am richtigen Hebel |
| B16 | P1 | Begegnung · Kippkran | B12, B14, B15 | Alle drei Verschlüsse solo und zu viert gesichert. Neustart behält die Wahl, löscht den Kampfzustand |
| B17 | P1 | Daten · Abschluss und erneuter Beitritt | B05, B13, B16 | Profil nach zwei Läufen und unterbrochener Bestätigung enthält je ein Archivblatt und Zeichen, drei Punkte je Figur |
| B18 | P1 | Bild und Ton · kontrollierter Gestaltungspass | B02, B11, B16 | Drei individuelle Bewegungsfolgen, ruhige Alternativen, lesbare Warnungen, getrennte Lautstärken, lückenlose Rechteübersicht |
| B19 | P1 | QA · Enddurchläufe und Regression | B17, B18 | Alle Slice-Fälle aus [[Testing Strategy]] mit Belegen, Messwerten, Abweichungen und Rücknahmetest. Vollspielfälle gesondert markieren |
| B20 | P1 | Produkt · Beobachtung und Entscheidung | B19 | Verständnisprobe aus dem Master, offene Risiken und klare Entscheidung zwischen Überarbeiten, Stoppen und Erweitern |
| B21 | P2 | Inhalt · zweite Route und weitere Rollen | B20 | Nur nach Erweiterungsbeschluss. Gleiche Lernstufen auf beiden Wegen, neue Figuren pro Gegenmechanik geprüft |
| B22 | P2 | Produkt · Duell- und Wirtschaftsversuche getrennt | B20 | Erst nach Einzelauftrag. Gleiches Kräftebudget im Duell, ökonomische Simulation ohne reale Käufe und unabhängige Freigabe |

## Lieferstufen und Rücknahme

1. **Papier und Verträge** mit B01–B06. Ohne funktionierende Wiederherstellung keine dauerhaften Daten.
2. **Technische Probe** bis B11. Bei Überlast zunächst Schmuck entfernen, anschließend geometrische Vereinfachung prüfen. Falls die Anzeige weiterhin versagt, zur Raumprobe zurückkehren.
3. **Vollständiger Durchlauf** bis B17. Erst bei erreichbarem Rückweg den größeren Gestaltungspass durchführen.
4. **Prüfung und Entscheidung** bis B20. Letzten geprüften Stand markieren. Bei Regression zurück auf diesen Stand, Schreibzugriffe sperren und Profilkompatibilität vor Rücknahme des Builds prüfen. Kein pauschales Zurücksetzen bestätigter Profile.

Die frühere [[Roadmap]] beschreibt den Projektkontext. Diese Liste konkretisiert ausschließlich die nächsten möglichen Arbeiten. Veröffentlichung, kostenpflichtige Dienste und externe Kommunikation sind keine automatischen Ergebnisse eines Meilensteins.
