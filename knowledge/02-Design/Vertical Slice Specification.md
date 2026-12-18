---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, phase2]
---
# Vertical Slice Specification

[[Master Game Design Document]] · [[Spielverlauf]] · [[Narrative Design Document]] · [[Testing Strategy]]

## Auftrag und Umfang

**Eine Fähre, zwei Fahrpläne, eine vollständige Rückkehr.** Die Probe soll beantworten, ob eine Gruppe nach einem einzigen Durchlauf das Gefahrenzeichen, den eigenen Zweig und die Folge ihrer Wahl erklären kann. 25–35 Minuten für den ersten Versuch sind eine ungetestete Annahme. Der Ablauf darf schneller sein. Keine Zeitstreckung, um das Ziel zu erzwingen.

Ein geschlossener PvE-Server, ein zusammenhängender Ort und ein bis vier Testende. Drei Figuren mit je zwei Aktionen, Passiv, drei Zweigen und einer Entfaltung. Die neun Zweige umfassen 27 Knoten. Zwei normale Gegnerarten und ein Boss. Sivan ist als Logbuchstimme in Textform präsent. Eine optionale Beobachtung ergänzt den Weg. Arcade-Modus und weitere Dungeons entfallen. Kein Matchmaking, kein öffentliches PvP, kein Kauf, kein Crafting und kein Übergang in andere Regionen.

## Raum und Aufgaben

| Abschnitt | Handlung und Kontrollpunkt | Fehler und Alternative |
| --- | --- | --- |
| Fährhof · 5 min | Auswahl, zwei widersprechende Tafeln, Pendel, Block und freie A/B-Probe. Persönliche Grundkurserfüllung nach Bewegung aus dem Bogen, wirksamer Abwehr und je einer Verwendung von A und B an der Probe. Drei Lernpunkte als Vorschuss. | Pendel ohne LP-Verlust wiederholbar. Statt enger Parade reicht normaler Block. Ohne Partner genügt die Grundform von A. Wer den Kurs bereits erfüllt hat, kann wiederholen oder überspringen. |
| Signalsteg · 5–7 min | Erste Bucht mit einem Spulenkäfer. Zweite mit einem Segelläufer hinter niedriger Sichtblende. Auf dem Rückweg beide zugleich. Den Abrieb unter dem Handlauf optional mit dem Logbuch vergleichen. | Seitengang bietet Annäherung ohne Fernfähigkeit. Nach jedem gesicherten Abschnitt Rückkehr zur sicheren Bucht mit vollen LP. |
| Zweigeteilte Winde · 4–6 min | Gesprungene Rolle untersuchen. Nach [[Multiplayer Design Document]] abstimmen. Entweder neue Rolle einsetzen und verriegeln oder Laufbeginn und Laufende markieren. Anschließend den gemeinsamen Hebel umlegen. | Jeder Schritt anhaltend sichtbar und einzeln machbar. Beim Ausfall eines Trägers kehrt sein Werkzeug auf die Werkbank zurück. Wahl und Hebelzustand sind der Kontrollpunkt vor dem Boss. |
| Kranplatz · 8–12 min mit Orientierung und Wiederholungsreserve | Drei Verschlüsse am selben Antrieb sichern. An der sicheren Schwelle Gefahrenzeichen ansehen und Bereitschaft bestätigen. | Bei Niederlage sofortiger neuer Versuch mit voller Ausdauer, vollen LP und leerer Resonanz. Kein erneutes Votum. |
| Anleger · 3–5 min | Lampe am reparierten Brett oder gestreiftes Signal am Umweg wiederfinden. Archivblatt „Die zweite Pegelspur“ und Fährzeichen „Kranarm“ als Erstabschluss ansehen. | Bei offenem Speicherstatus Ergebnis zeigen, Bestätigung gesondert nachreichen. Wiederholung ohne weiteren Anspruch. |

### Gegnerkarten

**Spulenkäfer** · 30 Basis-LP. Tritt ab 14 Studs Sichtkontakt in Kampf. Spannt die Vorderrolle 0,9 s, fixiert die Linie nach 0,5 s und rollt 10 Studs über eine Breite von 3. Erster Kontakt 12 Schaden und 3 Schub. Danach 1,4 s offen. Ausweichen, Block oder seitlicher Weg helfen. Wandkontakt stoppt die Fahrt. Nach Kontaktverlust an den Start zurückziehen, niemals in den Hof verfolgen.

**Segelläufer** · 24 Basis-LP. Hält 8–16 Studs Abstand und kündigt durch Falten des Segels 1 s lang einen horizontalen Bolzen an. Flug 24 Studs/s, maximale Strecke 20, erster Kontakt 10 Schaden. Nach 2 s neu ausrichten. Bei Annäherung unter 5 einmal 4 seitwärts bis zur nächsten Kante, danach 2 s verwundbar ohne weiteren Schritt. Kein Schuss durch Deckung. Die endliche Ausweichbewegung macht ihn auch für Emet erreichbar.

LP skalieren gemäß [[Combat Design Document]], auf ganze LP aufrunden. Bei vier Personen 93 und 75 LP. Die beiden Typen einzeln lehren. In der gemischten Gruppe je eine zusätzliche Spule ab drei Personen, keine automatische Nachproduktion. Gegner am Rand des gesicherten Weges zeigen ihren Rückzug an.

## Kippkran · Begegnungsvertrag

**Arena.** Runder Platz, Durchmesser 64 Studs. Dreieckiger Mittelsockel im Umkreis mit Radius 5, drei Werkzeugstände im Abstand von 120° auf Radius 20. Zwischen Mittelsockel und Stand bleibt ein umlaufender Weg. Schutzgeländer ohne Absturzschaden. Die begehbare Außenkante trägt eine durchlaufende Richtungskerbe. Vor dem Eintritt sieht man das Pendel einmal aus sicherer Position.

**Fortschritt.** Jeder Verschluss hat 60 × Gruppenfaktor Strukturpunkte, aufgerundet. Bei vier Personen 186 je Verschluss. Keine separate Boss-LP-Leiste. Treffer gelten nur am offen schraffierten Zahnrad. Gewöhnlicher Schub gegen den offenen Mechanismus verschiebt den nächsten Antrieb einmal pro Öffnung um 1 s. Keine Versetzung des Sockels. Bei null Strukturpunkten rastet das Rad ein. Alle aktiven Angriffsflächen enden und ein Crewmitglied betätigt den markierten Griff für 1 s. Bei Abbruch bleibt das Rad eingerastet. Erst der Griff startet die nächste Phase. Der dritte Griff beendet das Gefecht und löst den Abschluss aus.

| Verschluss | Lesbare Folge bis zur Öffnung | Alternative ohne besondere Fähigkeit |
| --- | --- | --- |
| I · Bremse | Pendel mit 1,5 s Vorschau über einen 90°-Sektor bis Radius 22. Einmal 16 Schaden und 4 Schub, abwehrbar. Danach Zahnrad am ersten Stand 6 s offen. | Zur Außenkante laufen oder frontal blocken, dann zum markierten Stand |
| II · Rolle | Erst zwei Bolzen im Abstand 1 s nach je 1,2 s Richtungswarnung, je 10 Schaden. Danach das Pendel aus I. Zweiter Stand öffnet 6 s. | Blende R01 fängt nur einen passenden Schuss. Auch mit der festen Seitenwand oder Block lösbar |
| III · Schwimmer | Zwei nacheinander markierte Bodenkorridore mit je 2 s Vorlauf, Breite 6, je 14 Schaden ohne Blockmöglichkeit. Danach Pendel und 6 s Öffnung am dritten Stand. | Korridore seitlich verlassen, Pendel mit R02 absichern oder ins Freie gehen. R03 verkürzt einen Weg, ein Fußweg bleibt immer frei |

Ziele beim Beginn jeder Warnung festlegen. Gefahren folgen keinem nachträglichen Positionswechsel. Abwechselnd die dem aktiven Stand nächste Person und die nächste noch nicht adressierte Person im Uhrzeigersinn wählen. Nur eine Gefahr gleichzeitig wirksam. Bleibt nach sechs Sekunden Reststruktur, schließt das Rad und dieselbe Folge beginnt erneut. Teilfortschritt bleibt bis zum Gruppenverlust erhalten. Wegpunktsicherung beim ersten und zweiten Griff ist bei fortdauernder Gefahr ein mögliches Resonanzereignis, der Abschluss selbst bringt keine Ladung.

**Plausibilität.** Solo reichen sechs leichte Treffer innerhalb einer Öffnung bei sofortigem Start. Gehwege und Fehler können weitere Öffnungen erfordern. Die reine Trefferzeit ist deutlich kürzer als das gesamte Zeitfenster für den Kranplatz. Bei zu kurzen Erstläufen Beobachtungsziel korrigieren, keine zusätzliche Schadenssperre einbauen.

### Lesbarkeit und Wechselwirkung am Kran

Die drei Verschlüsse sind am Sockel befestigt. Je eine sichtbare Zugstange verbindet sie mit dem zugehörigen Stand auf Radius 20. Das angreifbare Zahnrad und sein Griff befinden sich am Stand. Der Hebel bewegt die Sperrklinke am Fuß des Krans. Beide Teile leuchten gemeinsam auf, nur das äußere Rad besitzt eine Trefferfläche. Die Bolzen verwenden Reichweite 32, Geschwindigkeit 24 Studs pro Sekunde und das gewöhnliche Geschossverhalten. Der nächste Angriff beginnt erst nach Kontakt oder Ablauf des vorigen. Für den zweiten Bolzen gilt eine Sekunde Abstand zwischen den Schüssen als Minimum.

Im Hof und am Kran kontrollieren, dass die sichtbare Pendelfläche auf allen Geräten dieselbe Außenkante hat. Ein Aufenthalt genau im Zentrum eines Korridors darf mit normalem Gehen sicher beendet werden können. Beim Ausfall eines Trägers während der Griffbedienung bleibt die eingerastete Stellung erhalten. Kommt es gleichzeitig zum letzten Treffer gegen die Crew und zum bestätigten dritten Griff, zählt die Sicherung vor der Niederlage.

## Fertig erst bei folgendem Nachweis

- Drei getrennte Sololäufe ohne Zweig oder Entfaltungszwang und mindestens je ein Durchlauf zu zweit, dritt und viert. Alle erreichen die Rückfahrt. Beide Wahlfolgen und ein wiederholtes Unentschieden sind belegt.
- Im risikofreien Übungshof jede der drei Entfaltungen mit vier Abwehren laden, auslösen und die Gegenaktion aus Sicht einer zweiten Person zeigen. Übungszustand danach verwerfen. Im regulären Lauf einen neutralen Schnitt und einen versperrten Ausgang prüfen.
- Zwei aufeinanderfolgende Beitritte ins isolierte Testprofil zeigen dieselben drei Lernpunkte, dieselbe Auswahl und je einen Abschlussgegenstand. Tests mit absichtlich fehlgeschlagener Bestätigung zeigen keinen erfundenen Speichererfolg.
- Alle Pflichtinformationen sind auch auf Touch, mit abgeschaltetem Ton und reduzierter Bewegung verfügbar. [[Performance Requirements]], [[Security Architecture]] und [[Testing Strategy]] gelten zusätzlich. Jeder offene Datenverlust, unkontrollierbare Treffer oder unpassierbare Weg stoppt die Abnahme.
