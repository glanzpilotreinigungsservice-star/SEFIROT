---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, phase2]
---
# UI UX Design Document

[[Master Game Design Document]] · [[Art Direction Bible]] · [[Audio Design Document]] · [[Combat Design Document]] · [[Lesbarkeit und Gegenentscheidung]]

## Informationshierarchie

1. **Gefahr und Ausgang** im Raum. Durchgezogener Bogen bedeutet abwehrbar, unterbrochene Kontur verlangt Ortswechsel. Jede Fläche hat freie Kante, Richtung und ablaufende Kerben. Unmittelbare Gefahr überlagert Questmarker.
2. **Eigene Handlung** unten mittig. LP als durchgehende Leiste mit Zahl, Ausdauer in Abschnitten mit Kostenmarke, Resonanz als vier gefüllte Kerben. Bei Vorschau reservierte Kerben schraffieren. Abklingzeit in Sekunden. Ausgegraute Fähigkeit erklärt „Noch 10 Ausdauer“ oder „Ausgang belegt“.
3. **Gemeinsames Ziel** oben links unterhalb der sicheren Plattformfläche. Ein Tätigkeitswort und ein sichtbarer Bezugspunkt, etwa „Sichere die Rolle am Steg“. Bossanzeige oben mittig mit drei mechanischen Verschlüssen. Bei engem Display nur aktueller Verschluss mit Zähler. Die Gruppenleiste zeigt Rufzeichen, Hilfezustand und Bereitschaft, keine Schadensrangliste.

### Ablauf und Fehlerzustände

| Ansicht | Primärhandlung | Ausweg |
| --- | --- | --- |
| Profilabgleich | Letzte bestätigte Version laden | Erneut verbinden oder gekennzeichnete Übung ohne Speicherung |
| Auswahl | Figur drehen, A und B vergleichen, Solo oder Testgruppe wählen | Zurück ohne Verlust |
| Lager | Wurzel und Ende im Vorher-Nachher-Vergleich sehen. Preis, Erstattung und Änderung an A und gegebenenfalls B gemeinsam anzeigen | Verwerfen, Grundform oder bestätigen. Bei Ablehnung alten Stand anzeigen |
| Einsatz | Kurzes Ziel, bestätigte Aktionen und Abwehrfeedback | Eigenes Logbuch, Einstellungen und Austrittswarnung. Die Partie läuft weiter |
| Winde | Beide Folgen gleichzeitig lesen, stimmen und Ergebnis sehen | Vor Festlegung korrigieren oder enthalten |
| Rückfahrt | Gewählte Folge, Archivblatt, Status „wird gesichert“, „gesichert“ oder „nicht bestätigt“ | Erneute Prüfung oder Rückkehr mit Warnung |

## Eingabebelegung als Testentwurf

| Aktion | Maus und Tastatur | Gamepad | Touch |
| --- | --- | --- | --- |
| Bewegen und Blick | WASD und rechte Maustaste ziehen | Sticks links und rechts | Linker Stick, freie rechte Fläche |
| Leicht und schwer | Linksklick und Q | RT und RB | Zwei Größen im rechten Aktionsbogen |
| Block und Parade | F halten oder umschalten | LT | Schild, wahlweise Umschalter. Nur Beginn zählt als Parade |
| Ausweichen | Umschalt | B | Pfeiltaste im Bogen mit letzter Laufrichtung |
| A und B | 1 und 2 | X und Y | Zwei getrennte Symbole, ziehen zum Ausrichten |
| Entfaltung | R | Steuerkreuz oben | Vierkerben-Taste öffnet Vorschau |
| Interaktion, Hilfe, Bestätigung | E | A | Kontextknopf, bei Konkurrenz beschriftete Auswahl |
| Ziel fixieren oder lösen | Tab | Rechten Stick drücken | Zielrahmen antippen |
| Ziel wechseln | Mausrad bei Fixierung | Rechten Stick kurz seitlich | Nächstes sichtbares Ziel antippen |
| Abbrechen | C | Steuerkreuz unten | Abbruchfeld außerhalb des Aktionsbogens |
| Sprint | Linke Strg | Linken Stick drücken | Stick über äußere Schwelle oder Umschalter |
| Logbuch und Signale | L und G | Steuerkreuz links und rechts | Buch und Sprechblase mit Auswahl |

Keine Pflicht zu freien Sprüngen, Klettern an markierten Kanten per Interaktion. Plattformbelegung, Systemmenüs und Konflikte mit Standardsteuerung vor Umsetzung am Gerät testen. Jede Spielaktion umbelegbar mit Konflikthinweis und Rücksetzung. Alternative zu Ziehen und Halten durch Tippen zum Auswählen und erneutes Tippen zum Bestätigen. Bei Entfaltung startet erst explizite Bestätigung die Warnung. Auf einem Menü liegende Eingaben erreichen den Kampf auch beim Schließen nicht. Fokus kehrt zur auslösenden Taste zurück. Keine automatische Aktion beim Gerätewechsel.

## Zugänglichkeit und Abnahme

- Touch-Ziele als Annahme mindestens 48 × 48 logische Pixel, Abstand 8, verschiebbar und spiegelbar. Bei 640 × 360 und 1280 × 720 im Querformat höchstens zwei gleichzeitige Kontakte. Bei Hochformat Wechselhinweis mit erreichbaren Einstellungen. Schaltflächen aus Kamera- und Plattformbereichen heraushalten.
- Kontrastziel 4,5 zu 1 für Text, 3 zu 1 für zentrale Formen, bei 100, 150 und 200 % Schriftgröße prüfen. Längere Erklärungen umbrechen und scrollen. Farbe immer mit Form, Muster oder Text koppeln. Gefahrensymbole auch in Graustufen, ohne Ton und mit reduziertem Effektumfang prüfen.
- Lautstärke für Musik, Umgebung, Aktionen und Warnungen unabhängig von stumm bis voll. Untertitel mit Richtung und Quelle, keine Information nur über Vibration. Schütteln, Zwangszoom und dekorative Bewegung abschaltbar. Bei verringerter Bewegung ruhige Alternative voreinstellen. Zielhilfe erweitert keine Trefferfläche.
- Vor der ersten Wahl kann man Signale einzeln testen. Eine Testperson muss ohne Hilfstext die nächste Gefahr, die fehlenden Ressourcen und die Folge eines Abbruchs nennen können. Getrennte Tests mit motorischen und sensorischen Einschränkungen stehen aus. Keine Aussage vollständiger Barrierefreiheit.

Plattformbezug aus [[Technical Feasibility Report]] T05 und T09 sowie [[DevForum Stichprobe]] D14–D20. Die konkreten Maße und Tasten sind Projektvorschläge.
