---
phase: 1
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, technik, review]
---
# Technical Feasibility Report

[[Technische Dokumentation]] · [[Legendary Abilities Bible]] · [[DevForum Stichprobe]]

**Urteil** · Eine temporäre Änderung von Bodenregeln in derselben Arena ist plausibel. Das größte Risiko ist eine sichtbare Warnung, die zeitlich oder örtlich vom gültigen Treffer abweicht. Keine Messungen, kein Code, kein Studio-Test. Alle Zahlen unten sind vorgeschlagene Prüfbedingungen.

## Vom Tastendruck zur Rückkehr

1. Lokal sofort den eigenen Zielumriss zeichnen. Eingabe mit Aktionsnummer und Zielrichtung melden. Der Server prüft Zustand, Eingabetyp, sinnvolle Werte, Reichweite, Hindernisse, Rate und verfügbares Guthaben. Doppelte Nummern dürfen keinen zweiten Verbrauch auslösen (T01–02).
2. Nach Annahme veröffentlicht der Server Kennung, Revision, Besitzer, Zentrum, Achse, Regel, Start- und Endzeit. Clients leiten die aktuelle Phase aus derselben Zeitbasis ab. Für Zustandswechsel zuverlässige Ereignisse und abrufbaren Stand verwenden. Verlustbehaftete Meldungen ausschließlich für entbehrliche Effekte.
3. Der Server entscheidet Grenzübertritte und Kollisionen aus einfachen Kreis- und Streifentests. Keine Client-Trefferlisten. Für knappe Linienfälle eine kleine Toleranz mit getrennter Ein- und Austrittsschwelle erproben. Bei gleicher Zeit beide Kosten gemeinsam auswerten. Kein Vorrang nach Bildrate.
4. Bei später Verbindung aktiven Stand vor Eingabefreigabe anfordern. Ältere Revisionen ignorieren. Beim Ausfall des Besitzers Zone schließen, alle temporären Modifikatoren über ihre Kennung entfernen. Ein zweites Ende bleibt wirkungslos. Keine dauerhafte Änderung an Weltgeometrie oder Inventar (T06–07).
5. Die Entscheidung über Roblox Server Authority mit Vorhersage und Rücksetzung bleibt offen. Serverseitige Regelprüfung ist unabhängig davon erforderlich. Look-and-feel, Bewegungsabgleich und Kosten vor einer Architekturentscheidung vergleichen.

## Was ein Telefon immer zeigen muss

Grenzlinie, Muster, Pfeil, Countdown und Ausgang bilden die Mindestdarstellung. Bei fehlender Kulisse lokale Ersatzmarke verwenden. Dann erst Schmuck hinzufügen. Niedrige Stufe hat keine transparenten Vollbildflächen, Nachbilder oder Kamerafahrten. Hohe Stufe darf Kanten verzieren, niemals die Trefferfläche vergrößern. Kurzer musikalischer Wechsel mit Textsignal, reduzierte Bewegung ohne Zoom, sichtbarer Fokus und skalierbare Schrift. Eingabewechsel auch während des Zielens ermöglichen (T03–05, T08–09). D08 und D12 begründen die Prüfung ohne Partikel.

## Späteres Prüfprotokoll

| Fall | Messung und vorgeschlagene Schwelle | Konsequenz bei Abweichung |
| --- | --- | --- |
| 1 gegen 1, 4 gegen 4, zwei Zonen, zehn Minuten pro realem Gerät | Framezeit p95 höchstens 33,3 ms auf vereinbartem Einstiegsgerät, Spitzen und Speicher nach 30 Wiederholungen getrennt protokollieren | Profiler nach CPU/GPU prüfen, zuerst transparente Ebenen und Emitter senken |
| 0, 100, 250 ms gemessene RTT, zusätzlich Jitter und 2 % Verlust | Bestätigung, sichtbare Restwarnzeit und falsche Treffer pro 100 Versuchen messen. Keine doppelten Kosten | Bei Restwarnung unter 0,8 s die Vorlaufzeit überarbeiten |
| Gleichzeitigkeit, Abbruch, spätes Laden, Wiedereintritt | Identischer Endzustand auf Server und beiden Clients, keine Restboni | Revisionen und Bereinigung prüfen |
| Kleine Displays, Ton aus, reduzierte Bewegung, Graustufen | Testperson erkennt Regel und Ausgang vor Wirkung. Fehlbedienungen und verdeckte Tasten zählen | Symbole ändern, Layout verschieben, erneut testen |

## Technische Quellen

Alle T-Einträge stammen von Roblox, Creator Hub, offizielle technische Dokumentation. Dokumentstand laut Markdown-Metadaten und Abruf jeweils 18.12.2026. Hohe Aussagekraft für Plattformfunktionen, keine Leistungsgarantie für den Entwurf.

| ID | Titel | Dokumentierter Gegenstand | Anwendung |
| --- | --- | --- | --- |
| T01 | [Remote events and callbacks](https://create.roblox.com/docs/scripting/events/remote) | Einwegereignisse und unzuverlässige Übertragung | Verbindlichen Zustand und Dekoration trennen |
| T02 | [Securing the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) | Prüfung eingehender Daten und Aufrufraten | Aktivierung absichern |
| T03 | [Improve performance](https://create.roblox.com/docs/performance-optimization/improve) | Engpässe bei Berechnung und Rendering | Qualitätsstufen getrennt messen |
| T04 | [MicroProfiler](https://create.roblox.com/docs/studio/microprofiler) | Zeitanteile je Frame aufschlüsseln | Spitzen statt nur Durchschnitt prüfen |
| T05 | [Accessibility guidelines](https://create.roblox.com/docs/production/publishing/accessibility) | Präferenzen für Bewegung, Text und Transparenz | Kontrast und ruhige Variante |
| T06 | [Instance streaming](https://create.roblox.com/docs/workspace/streaming) | Dynamisches Laden und Entladen von Instanzen | Zone unabhängig von Dekoration beschreiben |
| T07 | [Client-server runtime](https://create.roblox.com/docs/projects/client-server) | Replikation und Verzögerung | Späte Zustandsübernahme prüfen |
| T08 | [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters) | Lebensdauer, Rate und Darstellung von Partikeln | Kurze, sparsame Emission |
| T09 | [Input](https://create.roblox.com/docs/input) | Mehrere Eingabemethoden und bevorzugte Eingabe | Touch, Tastatur und Controller wechseln |
