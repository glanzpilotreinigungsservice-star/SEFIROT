---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, phase2]
---
# Skill Tree Design Document

[[Master Game Design Document]] · [[Character Design Bible]] · [[Economy Design Document]] · [[Baumübersichten]]

## Kauf, Probe und Wechsel

Alle Zahlen sind vorläufig. Jede der 36 Zeilen ist ein eigener Baum mit drei Knoten. Die ID plus W, L oder R bezeichnet einen Knoten eindeutig. Beispielsweise verlangt 01aL die gelernte Wurzel 01aW. **W kostet einen Lernpunkt**, **L und R jeweils zwei weitere**. Für W sind die verfügbare Figur und der abgeschlossene Grundkurs erforderlich. Im Übungshof sind alle Knoten kostenlos auf Probe verfügbar. Vor dem ersten Feldeinsatz eines Zweigs einmal dessen Grenze demonstrieren lassen, etwa den ungeschützten Rücken. Die Übung kann ohne Leistungsprüfung bestätigt werden.

```mermaid
flowchart TD
    G[Grundkurs] --> W[Wurzel · 1]
    W --> L[Linkes Ende · 2]
    W --> R[Rechtes Ende · 2]
```

Je Figur drei Zweige a, b und c. Je Zweig maximal ein Ende gelernt. **Nur ein Zweig aktiv**, auch die Grundform ohne Zweig ist zulässig. Keine Voraussetzung über Figurengrenzen. Rückgabe einer Wurzel erstattet alle zugehörigen Kosten. Im Lager erfolgt der Tausch als ein Vorgang mit Vorschau auf gelöschte Knoten. Beim Laden ungültiger Kombinationen Grundform verwenden und Korrektur anbieten. Keine Punkte vernichten. PvP stellt alle Alternativen zur Wahl mit identischer aktiver Tiefe.

Drei Punkte pro Figur nach Tutorial, je drei weitere nach Kapitel 2 und 3, maximal neun. Kapitel 2 und 3 meinen hier die erste und zweite abgeschlossene Routenetappe nach der Glasreede, unabhängig von der Gebietsnummer. Keine erneute Gutschrift für den Abschluss von Kapitel 1. Mit drei Punkten kann bereits jede Kombination einzeln getestet werden. Mit neun können drei Varianten gespeichert bleiben. Aktive Investition maximal drei. Der Slice umfasst nur die ersten neun Zweige, mit vollständiger Auswahl ihrer beiden Enden.

## Wechselwirkungen

W verändert A. Enden verändern W oder die Beziehung zu B. Wo ein Ende B während A zulässt, ist das ein expliziter Anschluss für denselben Auslöser. Er verbraucht eine reguläre B-Nutzung inklusive Kosten und Abklingzeit. Bei fehlender Ausdauer oder blockiertem Ziel bleibt die bisherige Aktion bestehen. Die zweite A-Eingabe für Rückkehr, Abbruch oder Verschiebung kostet nichts. Während einer laufenden Entfaltung ändern Zweige weiterhin nur A und ausdrücklich genannte B-Effekte. Alle übrigen Werte aus der Figurenbibel gelten weiter.

## 01 Eliyahu

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 01a Gegenlicht | Fängt das erste gegnerische Geschoss auf der Bahn ab. Während A bleibt Eliyahu stehen. | Statt Schubschutz verkürzt der Fang die verbleibende B-Zeit um 1 s. | Auf B während A verzichten und nach Fang 2 seitwärts ohne Unverwundbarkeit treten. |
| 01b Leitfeuer | Bahn 14 × 1. Der Ausgang ist schon vor Aktivierung sichtbar. | B an das ferne Ende setzen, Blende nur 2 breit. | Bahn 4 s, aber nur nutzbar, wenn B bereit bleibt. |
| 01c Nachglut | Bahn startet am Stand vor 1 s, maximal 6 entfernt. Bei fehlender gültiger Spur bleibt A gesperrt. | B von der Spur ausrichten, dafür nur 0,6 s Dauer. | A bei B-Einsatz löschen, an der Spur einmal 2 Schub im Radius 2 auslösen. |

## 02 Emet

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 02a Töpferscheibe | Erster Frontschub dreht um 90° zur gewählten Seite. Kein Schutz von hinten. | B schiebt nach Drehung seitlich statt vorwärts. | Halbe seitliche Distanz, dafür endet A sofort und B verliert 1 s Restzeit. |
| 02b Tragwerk | Ein Partner in 2 erhält denselben Schutz. Plattenradius fällt auf 2. Beide teilen eine Auslösung. Bei Gleichzeitigkeit hat Emet Vorrang. | Partner hat Vorrang, falls beide zugleich getroffen werden. B reicht nur 3, schützt danach den anderen für 0,5 s gegen Schub. | Partner löst bei Verbrauch eine Schubwelle von 1 im Radius 2 aus. Kein eigener Schutz. |
| 02c Rissleser | Zeigt die gefährdete Plattenkante erst mit der sichtbaren Schubwarnung, höchstens 1 s vor Einschlag. Nach erstem Verbrauch bleibt die Platte 2 s brüchig und unersetzbar. | B auf brüchiger Platte tauscht 4 Schaden gegen 2 zusätzlichen Schub. | B ohne Schaden räumt die brüchige Platte ab und gibt einen Rückschritt von 3. |

## 03 Azriel

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 03a Rückweg | Reichweite 12. Ziel ab Setzen für alle sichtbar. | Rückkehr bis 4 s möglich, sperrt B solange die Marke liegt. | B beendet den Rückweg und setzt nur seinen Hieb am Ziel ab, falls in 5. |
| 03b Bote | Ein zustimmender Partner in 8 darf statt Azriel die Marke nutzen. Ohne Annahme verfällt sie. | Annahmefenster 4 s, B bis zur Entscheidung gesperrt. | Ziel nach Annahme 2 neben Azriel verschieben, nur bei freiem Platz und erneuter Zustimmung. Bis zur Entscheidung ist B gesperrt. Die Verschiebung verbraucht kein B. |
| 03c Spurenleser | Marke registriert den ersten Durchtritt in Radius 2, zeigt Ort und Zeitpunkt 2 s, kein Rücksprung. | Durchtritt öffnet für 1 s einen B-Schritt von 5 ohne Hieb. | B verbraucht eine noch unbenutzte Marke und stößt dort um 2 statt zu schneiden. Sichtkontakt bis 8. |

## 04 Liora

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 04a Peilung | Achse 16, Korrektur nur 10°. | B entlang der Achse reicht 21, Schaden 12. | Starre Ausrichtung, Vorschau zeigt auch Deckung. B bleibt bereit, kann während A nicht zielen, A wird 3 breit. |
| 04b Umlauf | Einen Punkt seitlich um 2 versetzen, Messung erst nach 1,2 s. Die Linie folgt dem versetzten Punkt. | B in Richtung des Punktes wird breiter, Reichweite nur 12. | Punkt nach B an erste Kollision legen, sofern in 10. Keine weitere Korrektur. |
| 04c Freihand | Zwei Punkte, 0,6 s Vorlauf, Reichweite 8. | B direkt nach A fliegt nur 10, darf aber die Richtung neu wählen und hat 0,2 s weniger Vorlauf. | A ohne Schaden verschiebt Liora 3 seitwärts zum zweiten Punkt. |

## 05 Nahar

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 05a Lotsenruf | Rinne 7 lang, 1 s Vorschau vor Einsatz. | B dreht die Rinne, verbraucht aber seinen Schaden. | Rinne 4 breit, endet beim ersten B. |
| 05b Kiel | Halbiert eigenen Schub auf der Rinne, sperrt dort schnelle Bewegung inklusive Ausweichen. | B gibt den Halt auf und versetzt Nahar 2 rückwärts. | B hält die Position und schützt einen Partner vor einem Schub, wirkt dafür nur in Radius 2. |
| 05c Nebenarm | Zwei parallele Rinnen mit je 1 Schrittbonus und 1,5 Breite. | B tauscht den Schaden gegen Umkehr einer Rinne. | Beide Rinnen beginnen weiter auseinander. B wirkt nur in der Lücke, Schub steigt um 1. |

## 06 Tirza

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 06a Zupfen | Vorlauf 0,35 s, Breite 1, Reichweite 7. | B beendet die Welle und legt den Ring am letzten Wellenort, höchstens 6 entfernt. | B nach Fehlschlag tritt 5 statt 4, Ring entfällt. |
| 06b Spannen | Reichweite 15, Warnung 1 s. | Welle bleibt am B-Ring stehen und breitet sich dort im Radius 2 aus. Keine zweite Schadensinstanz. | A erreicht 18, falls Tirza bis zum Ende auf B verzichtet und stehen bleibt. |
| 06c Dämpfen | Eigene Welle vor Treffer auflösen für einen Seitenschritt um 2 ohne Unverwundbarkeit. | Schritt zum B-Ring bis 5, verbraucht den Ring. | Nur 1 Schritt, dafür 1 s kürzere B-Restzeit. |

## 07 Oren

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 07a Anstieg | Lauf 5, Schub auf Oren währenddessen halbiert. | B nach Kontakt deckt 120°, aber nur 0,6 s. | B vor A verbraucht die Deckung zugunsten eines schubfesten Laufs, Schaden sinkt auf 8. |
| 07b Kehre | Einmal bis 45° abbiegen, Schub fällt auf 1. | B bremst den Lauf, neue Frontdeckung beginnt am Haltepunkt und hält 0,7 s. | Bis 70° drehen, nach Drehung 0 Schub und B bis zum Laufende gesperrt. |
| 07c Absetzer | Lauf nach 3 abbrechen, stattdessen Schutzkreis Radius 2 für 1 s gegen einen Schub, kein Treffer. | B deckt die Kreisrückseite statt Orens Front. | B opfern für Kreisradius 4 bei nur 0,6 s Dauer. |

## 08 Mira

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 08a Innenring | Bogenlänge 3 und Winkel 120°. | B am Ende erhält Radius 4, Schaden 10. | Bei B auf halbem Weg stoppt der Bogen, B stößt 2 statt Schaden zu verursachen. |
| 08b Außenring | Bogen 8, danach 0,4 s zusätzliche Erholung. | B am Startort statt am Ende auslösen, nur bei freier Sicht bis 6. Radius 2. | B für den Lauf sperren, dafür einmal Richtung spiegeln und Lauflänge auf 6 reduzieren. |
| 08c Speiche | Gerader Ausfall 6, ohne Schubschutz. | B an früher Kollision schiebt um 3, entfällt als Schadensquelle. | Mit B den Ausfall nach 3 beenden, kleiner Ring Radius 2 am Endpunkt. |

## 09 Keren

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 09a Böe | Vorlauf 0,35 s, Versatz nur 1. | B vor A kehrt die Kurve um und verkürzt den Wurf auf 10, verbreitert ihn um 1. | B nach Wandkontakt reicht 8, der Winkel fällt auf 35°. |
| 09b Windstille | Abbruch im Vorlauf gegen Seitenschritt 3, Wurf entfällt. | B übernimmt beim Abbruch die Gegenrichtung mit Schub 3 und Schaden 4. | Abbruch löscht 1 s B-Restzeit, Schritt nur 1. |
| 09c Doppelruf | Zwei Würfe aus dem Stand mit je 5 Schaden, Versatz links und rechts. | B vor dem Wurf bündelt beide Bahnen auf eine Seite mit Reichweite 16, sperrt Bewegung bis Abwurf. | Zweiten Wurf zugunsten eines B-Kegels von 90° aufgeben, B-Schaden 6. |

## 10 Aviv

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 10a Randnotiz | Feldradius 2, Vorschau 1,2 s. Letzte eigene Klasse wird angezeigt. | B in die Feldmitte richten, wirkt nur dort und schiebt 3. | B vor Auslösung löscht das Feld, alle Beteiligten sehen die zuletzt registrierte Klasse 2 s, B-Restzeit sinkt um 1 s. |
| 10b Querlesen | Zwei Gegner getrennt erfassen, erste Auslösung beendet Feld. Aviv zeigt seinen Standort während der Vorschau. | B setzt die Zählung beider zurück, verlängert Feld um 1 s, kein B-Schaden. | Auf zweiten Gegner verzichten und B aus dessen sichtbarer Richtung ankündigen. B bleibt am eigenen Ort, Kegelbreite verdoppelt bei halber Länge. |
| 10c Revision | Feld einmal neu setzen, Trefferhistorie gelöscht und neue Vorschau 1 s. | B bestimmt den neuen Ort bei Treffer, Feld endet nach 2 s. | B während Neusetzen sperren und Radius auf 4 erweitern, 6 Feldschaden. |

## 11 Dalia

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 11a Lose Leine | Leine bis 12, Aufbau 1 s. | B löst sie am entfernten Ende aus, nur 6 Schaden und kein Rückschritt. | Leine 8 lang bei stillstehender Dalia, B beendet sie. |
| 11b Gegengewicht | Während die Leine steht bleibt Dalia schubfest, kann aber nicht vorwärts laufen. | B löst die Verankerung für Rückschritt 6 ohne Schaden. | Kein Rückschritt bei B, stattdessen Schub 2 an der Leine, die darauf verfällt. |
| 11c Schnitt | Leine vor Durchtritt lösen für 0,7 s Schubschutz. Kein Leinenschaden nach Auflösung. | B überträgt Schutz an Partner innerhalb 4, ohne Angriff. | B während Schutz bewegt 5 zur Seite statt zurück, nur 6 Schaden. |

## 12 Sivan

| Zweig | W · 1 | L · 2 nach W | R · 2 nach W |
| --- | --- | --- | --- |
| 12a Köper | Schirm 1,5 s, Erholung danach um 0,4 s länger. | B beendet A zugunsten eines Schubs um 3 ohne Schaden. | B während A sperren, Schirm deckt 130°, Schadensminderung nur 35 %. |
| 12b Saum | Schirm nur an den äußeren 20° jeder Seite. Dort wird ein leichter Treffer ganz abgefangen. Mitte offen. | B nach Abfangen richtet sich zur Trefferseite, Breite 3, Reichweite 3. | B verbraucht die ungenutzte Kante für einen Seitenschritt 2 ohne Angriff. |
| 12c Wende | Schirm gegen geraden Schritt 4 eintauschen, kein Schutz. | B an der Spitze hat 3 Breite, aber nur 10 Schaden. | B stoppt den Schritt vorzeitig und öffnet 0,5 s Basisschirm statt Angriff. |

## Nachweis

108 Knoten und 72 zulässige Wurzel-Ende-Paare. Jede der 36 Wurzeln muss auch ohne Ende funktionieren. Jede Wahl mit null, einem, zwei und drei freien Punkten sowie bereits beiderseits belegten Enden als ungültigem Altprofil prüfen. In 01aL kostet der volle Pfad drei Punkte, 01aR darf nicht gleichzeitig aktiv sein. Wechsel zu 02a innerhalb derselben Figur ist ungültig. Nach Rückgabe und erneutem Beitritt müssen Punktestand, aktive Version und Vorschaubeschreibung übereinstimmen.
