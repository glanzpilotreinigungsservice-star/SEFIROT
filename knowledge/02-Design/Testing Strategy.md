---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, technik, qa]
---
# Testing Strategy

[[Master Game Design Document]] · [[Technical Feasibility Report]]

## Prüfziel

Ein geschlossener Lauf muss mit einer bis vier Personen reproduzierbar bleiben. Die verbindlichen Entscheidungen aus [[Technical Design Document]], die Eingangsprüfung aus [[Security Architecture]] und die Budgets aus [[Performance Requirements]] werden getrennt geprüft. Dieser Plan enthält keine ausgeführten Spieltests.

## Automatisierte Testarchitektur

| Stufe | Geplanter Aufbau | Nachweis |
|---|---|---|
| Dokumentation und statische Prüfung | Vault-Prüfung, Formatierung, strikte Luau-Typprüfung und Prüfung verbotener Modulabhängigkeiten | Fehler mit Datei, Zeile und betroffener Regel |
| Reine Modulprüfung | Luau-Testläufer mit austauschbarer Uhr, reproduzierbarer Zufallsfolge und synthetischen Profilen | Pro Fall Ausgangszustand, Aktionen und erwarteter Endzustand |
| Vertragstest | Simulierte Übergabe zwischen Eingabe, Serverprüfung, Raumregeln und Darstellung | Passende Revisionen, zulässige Felder, identische Kosten |
| Speichertest | Speicherersatz mit konkurrierenden Schreibern, wiederholtem Callback, abgebrochener Bestätigung und Drosselung | Kein Überschreiben neuerer Profile, jeder Beleg höchstens einmal |
| Studio-Integration | Isolierter Server mit mehreren Clients, echte Replikation und Eingabegeräte | Aufzeichnung der Zeitachse je Client, Serverstand und Bereinigung |
| Geräteabnahme | Physische Referenzgeräte mit realer Bedienung und Profiler | Verteilungen, Spitzen, Sichtbarkeit und Bedienfehler |

Jeder Fall erhält frische Zustände. Zeitabhängige Regeln werden direkt vor, auf und nach der Grenze geprüft. Eine aufgenommene Folge abstrakter Eingaben darf ohne personenbezogene Daten wiederholt werden. Gleiche Anfangswerte und Reihenfolge müssen denselben fachlichen Endzustand erzeugen. Die Reihenfolge gleichzeitig eintreffender Entfaltungen zusätzlich permutieren.

## Vorrangige Fälle

| ID | Ausgangslage und Handlung | Erwartung |
|---|---|---|
| QA01 | Neues Konto, Tutorial beenden, neu verbinden, Kapitel 1 zweimal abschließen | Genau drei Punkte Budget je Figur, eine Gutschrift und ein Abschluss |
| QA02 | Wurzel und erstes Ende wählen, zweites Ende ergänzen, zu Emet wechseln | Erste Auswahl kostet 1 + 2. Zweites Ende abgewiesen. Emet behält eigenes Budget |
| QA03 | Aktion A bei erschöpfter Ausdauer und Aktion B während Sperrzeit anfordern | Keine unzulässige Wirkung oder negative Leiste. Quittung korrigiert Vorschau |
| QA04 | Bei 100 Resonanz denselben Antrag zweimal zustellen, danach in der Vorwarnung durch erlaubten Schub unterbrechen | Eine Reservierung, 75 zurück, keine aktive Zone oder Sperrzeit |
| QA05 | Ziel ohne zwei freie Ausgänge wählen | Keine Aktivierung, 100 verfügbar |
| QA06 | Zwei identische Kreise, anschließend drei gleichzeitige Anträge am selben Ort | Im ersten Lauf neutrale Fläche bei gleichen Kosten. Im zweiten alle ohne Kosten zurückgewiesen |
| QA07 | Als Gast einer fremden Zone mitten in der Wirkung neu verbinden, ältere Revision nachreichen | Aktive Restzeit stimmt, kein erneuter Verbrauch. Während des Abgleichs keine Eingabe. Im laufenden Gefecht bis zum nächsten sicheren Stand nur beobachten |
| QA08 | Besitzer verlässt Partie, Endmeldung zweimal verarbeiten | Keine Restboni, verwaisten Marker oder zusätzlichen Kosten |
| QA09 | Sieben Gegner aktiv, Kippkran und weitere Welle angefordert | Höchstens acht aktiv, Boss mitgezählt. Nachlaufende Welle wartet |
| QA10 | Speicherantwort nach erfolgreicher Buchung fehlt, dann erneuter Auftrag | Bestehender Beleg erkannt. Budget und Profil bleiben konsistent |
| QA11 | Veraltete Schreibgeneration und spätere unbekannte Schemaversion getrennt prüfen | Beide Schreibvorgänge abgewiesen. Originalprofil unverändert |
| QA12 | Ungültige Eingabeform und Überschreitung der Aufrufgrenze mit synthetischen Nachrichten | Keine teure Folgeoperation, begrenzte Protokollmenge, andere Teilnehmer bleiben handlungsfähig |
| QA13 | Animation fehlt, Ton und Partikel aus, reduzierte Bewegung, Touchwechsel | Regel, Ausgang und Wirkung zeitgerecht lesbar. Keine festhängende Aktion |
| QA14 | Profilabruf gestört, anschließend gültiges Altprofil zweimal migrieren | Kein leeres Ersatzprofil, zweite Migration ändert nichts mehr |
| QA15 | Im Übungshof alle Enden ausprobieren, Verbindung verlieren und ins Lager zurückkehren | Gespeicherte Wahl unverändert. Keine Lernpunkte oder Gegenstände aus der Probe |
| QA16 | Bei Abschluss des Kippkrans Bestätigung verlieren, erneut verbinden und denselben Abschluss abgleichen | „Die zweite Pegelspur“ und „Kranarm“ je einmal, drei Lernpunkte Budget je Figur |
| QA17 | Im Vollspiel Kapitel 2 und 3 abschließen, drei Alternativen speichern, weiteres Kapitel und Figurenwechsel prüfen | Budget 6, dann 9, danach weiterhin 9. Je Figur maximal ein aktiver Zweig mit bis zu drei Punkten |
| QA18 | Gastgeber einer Entfaltung im Vorlauf und in einem zweiten Lauf während der Wirkung trennen | Technische Trennung vor Wirkung löst offene Reservierung. Aktive Zone endet ohne Erstattung, Sperre bleibt nach Wiederbeitritt |

## Studio- und Geräteprüfung

Solo, Zweiergruppe und volle Gruppe jeweils mit allen drei Figuren prüfen. Zusätzlich eine Dreiergruppe durch Ausstieg aus voller Gruppe erzeugen. Basisnetz ohne künstliche Verzögerung, dann 100 und 250 ms gemessene RTT. Beim höchsten Profil 2 % Verlust und variable Verzögerung ergänzen. Tatsächliche Werte je Richtung protokollieren. Die nominelle Simulatoreinstellung allein genügt nicht. Zuerst ein störungsfreier Referenzlauf, dann je eine Störung und abschließend die Kombination.

Telefonhoch- und Querformat auf abgeschnittene Bedienelemente prüfen, bei nicht unterstützter Ausrichtung die Rückkehr zur vorgesehenen Ansicht testen. Controllerfokus nach Menüwechsel, Touch bei kleinen Displays, Textskalierung, Graustufen, stumme Wiedergabe und reduzierte Bewegung durchgehen. Die Gerätesimulation prüft das Layout. Leistung und thermisches Verhalten benötigen reale Geräte.

## GitHub und Freigabe

Später pro Pull Request die statische Prüfung vor Modul- und Vertragstests ausführen. Nach Erfolg folgt der lokale oder freigegebene CI-Build mit Rojo. Die Organisation der Jobs setzt keine Veröffentlichung voraus. Bei fehlendem Studio-Läufer bleibt die Integrationsprüfung ausdrücklich offen. Ein lokaler Luau-Test kann Plattformdienste nur über Ersatzkomponenten abdecken. Datenspeichertests mit echten Diensten benötigen eine getrennte Testumgebung und explizite Freigabe. Keine Produktionsdaten oder kostenpflichtigen Testdienste einplanen.

Ein Prüfbeleg umfasst Commit, Regelversion, Gerät, Teilnehmerzahl, Netzprofil, Eingabefolge, Soll und Ist, Wiederholungszahl, Abweichung und verantwortliche Person. Datenverlust, unzulässiger Schaden, fehlende Warnungen, blockierter Wiedereintritt oder Überschreitung der Gegnergrenze sperren die Abnahme. Für jeden behobenen Fehler einen reproduzierbaren Regressionstest aufnehmen und den betroffenen Lauf wiederholen. PvP und Käufe gehören nicht zur Slice-Abnahme.

## Belege

Roblox Creator Hub, Stand und Abruf 18.12.2026. [Studio testing modes](https://create.roblox.com/docs/studio/testing-modes) beschreibt Mehrclient- und Gerätesimulation. [MicroProfiler](https://create.roblox.com/docs/studio/microprofiler) dient der späteren Zeitanalyse. Beide sind offizielle Werkzeugquellen. Die Fälle und Abnahmekriterien wurden für dieses Projekt entworfen.
