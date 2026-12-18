---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, technik, sicherheit]
---
# Security Architecture

[[Master Game Design Document]] · [[Technical Feasibility Report]]

## Schutzbedarf

Die Glasreede muss auch mit einem fehlerhaften Client spielbar bleiben. Zu schützen sind gespeicherte Entscheidungen, die gemeinsame Zeitachse der Partie, faire Treffer und die Verfügbarkeit des Servers. Die geschlossene Gruppe begrenzt den Zugang. Sie ersetzt keine Prüfung je Aktion. Die Datenfelder beschreibt [[Technical Design Document]].

## Vertrauensgrenzen

| Grenze | Risiko | Vorbeugung | Ausfallverhalten |
|---|---|---|---|
| Beitritt zur Partie | Unzulässiger Platz oder veralteter Wiedereintritt | Teilnehmerliste, Serverphase und aktive Sitzung prüfen | Keine Figur zuweisen, verständliche Rückmeldung |
| Eingabe zum Kampf | Fremde Figur, unzulässige Aktion oder doppelte Belastung | Absender aus Plattformkontext, Sitzung, Reihenfolge und Aktionsliste prüfen | Wunsch verwerfen, bei Bedarf aktuellen Stand senden |
| Räumliche Entscheidung | Darstellung und gültige Position widersprechen sich | Bewegung aus zulässigem Zustand, Zeitfenster, Gelände und bekannten Schüben beurteilen | Letzten plausiblen Stand abgleichen, betroffene Wirkung aussetzen |
| Fortschrittsänderung | Mehrfachvergabe oder Auswahl fremder Knoten | Serverseitiger Tutorial- und Kapitelbeleg sowie gültiger Verzweigungsgraph | Ganze Änderung ablehnen, vorherige Auswahl erhalten |
| Persistenz | Veralteter Server schreibt nach erneuter Verbindung | Schreibgeneration, Besitzer und Profilrevision gemeinsam prüfen | Änderung anhalten, keine Überschreibung mit Standarddaten |
| Inhaltsimporte | Unerwartete Skripte oder unklare Lizenz | Herkunft, Lizenz, Abhängigkeiten und enthaltene Skripte vor Freigabe prüfen | Import außerhalb der Testwelt zurückhalten |

### Reihenfolge der Prüfung

1. **Günstige Vorprüfung.** Bekannter Nachrichtentyp, gültiger Absender und grobe Aufrufgrenze vor aufwendigen Abfragen. Keine vom Client gewählten Speicherpfade oder Modulnamen.
2. **Form.** Nur die für diese Aktion erlaubten Felder und Datentypen akzeptieren. Nummern ganzzahlig, fortlaufend und endlich. Zielvektor endlich und von Null verschieden. Strukturtiefe und Listenlänge über ein festes Schema begrenzen.
3. **Zustand.** Passt die Sitzung? Ist die Figur einsatzfähig, die Aktion freigeschaltet und die Sperre abgelaufen? Sind Kosten gedeckt? Ein Ausrüstungswechsel während einer gebundenen Aktion bleibt gesperrt.
4. **Raum und Zeit.** Reichweite ab der bestätigten Position, Sichtlinie, Hindernisse, zulässige Fläche, zwei Ausgänge bei Entfaltung und aktuelle Serverphase prüfen. Die Anzeigezeit des Clients begründet keinen Treffer.
5. **Verbindliche Änderung.** Kosten und Wirkung im selben logischen Übergang vermerken. Doppelte Nummern können die frühere Quittung erhalten. Sie erzeugen keine weitere Wirkung. Eine neue Sitzung erhält einen neuen Nummernraum.
6. **Antwort.** Nur öffentlich sichtbare Wirkung und eigene Kosten übermitteln. Andere Profile, interne Entscheidungswerte und Rohfehler bleiben serverseitig.

## Vorläufige Aufrufgrenzen

Die Zahlen sind Startwerte für Belastungstests, keine Roblox-Grenzwerte. Jeder Absender erhält je Nachrichtengruppe ein eigenes Guthaben. Ein Aufruf kostet eine Einheit. Zeit füllt den Vorrat bis zur Kapazität wieder auf. Die fachliche Sperrzeit gilt auch bei vollem Guthaben.

| Nachrichtengruppe | Nachfüllung je Sekunde | Vorrat | Reaktion bei Erschöpfung |
|---|---:|---:|---|
| Diskrete Kampfaktionen inklusive A/B | 12 | 18 | Überschuss verwerfen und Ablehnungen bündeln |
| Entfaltung als zusätzlicher Filter | 1 | 2 | Keine Raumabfrage und keine Reservierung |
| Zweigauswahl | 1 | 3 | Aktuelle Auswahl behalten |
| Vollständiger Wiederabgleich | 0,5 | 2 | Anforderungen zusammenfassen und nächsten zulässigen Abruf anzeigen |

Kontinuierliche Bewegung und lokale Kamerasteuerung liegen außerhalb dieser diskreten Kanäle. Den Vorrat an eine bestehende Sitzung binden und bei endgültigem Austritt freigeben. Zusätzlich je Server die Zahl teurer Raumprüfungen überwachen. Überlast darf keinen Teilnehmer dauerhaft verdrängen. Bei fehlender Kapazität den gesamten konkurrierenden Entscheidungsblock ohne Kosten zurückstellen oder ablehnen.

## Anti-Cheat und Beobachtbarkeit

Eine auffällige Bewegung kann aus Schub, instabiler Verbindung oder einer Positionskorrektur entstehen. Zuerst gültige Bewegungsursachen berücksichtigen. Bei unklarer Lage Zustand neu abgleichen. Wiederholte gesicherte Regelverletzungen erlauben die Begrenzung des betroffenen Kanals. Eine Kontosperre erfordert eine separate überprüfbare Entscheidung. Ein einzelner Latenzausreißer genügt keinesfalls.

Für jedes Betriebsereignis genügen Build, relative Serverzeit, wechselnde Sitzungskennung, Regelcode, Anzahl und betroffener Bereich. Beispiele sind verworfene Sequenzen, gescheiterte Speicherbestätigungen, fehlgeschlagene Migrationen und veraltete Schreibgenerationen. Wiederholungen in Zeitfenstern zusammenfassen. Kein Chat, keine vollständigen Nutzlasten, Profildumps, Gerätefingerabdrücke oder Zugangsschlüssel. Im Slice bleiben Diagnosen sitzungsbezogen. Export, Zugriffsrollen und Löschfrist vor einer dauerhaften Ablage separat festlegen.

**Störfall.** Bei gehäuften Speicherfehlern Fortschrittsänderungen aussetzen, sichtbaren Status setzen und den letzten bestätigten Stand erhalten. Betroffene Regelversion und Fehlercode sichern. Nach einer Korrektur zunächst mit synthetischen Profilen prüfen, dann eine isolierte Sitzung beobachten. Erneute Freigabe erst nach erfolgreicher Wiederanlaufprobe in [[Testing Strategy]].

## Belege

Roblox Creator Hub, Stand und Abruf 18.12.2026. [Securing the client-server boundary](https://create.roblox.com/docs/scripting/security/client-server-boundary) behandelt Validierung und Ratenbegrenzung. [Remote events and callbacks](https://create.roblox.com/docs/scripting/events/remote) erläutert den Aufrufkontext. Die offiziellen Leitlinien tragen die Kontrollprinzipien. Die projektspezifischen Grenzen und Reaktionen sind ungetestet.
