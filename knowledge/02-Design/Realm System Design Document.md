---
phase: 2
status: in Prüfung
tags: [sefirot, design, realms]
---
# Realm System Design Document

[[Master Game Design Document]] · [[Legendary Abilities Bible]] · [[Combat Design Document]] · [[Technical Feasibility Report]]

## Eine vorübergehende gemeinsame Regel

Die Glasreede bleibt auch während einer Entfaltung dieselbe begehbare Umgebung. Wer einen Streifen aufspannt, kann seine Wirkung selbst verlieren, wenn ein Gegenüber ihn zuerst nutzt. Die zwölf Entfaltungen sind die zwölf legendären Fähigkeiten. Die Spezialisierungen beeinflussen A und verleihen keine zweite Entfaltung. Alle Zeit-, Größen- und Leistungswerte sind ungetestete Entwurfsannahmen. Die Parameter der Phase 1 gelten weiter. Neu sind die Abgrenzung gültiger Ereignisse und die Regeln für Randfälle.

### Gemeinsames Datenblatt für R01 bis R12

| Moment | Voraussetzung und Preis | Sichtbare Rückmeldung |
| --- | --- | --- |
| Aufbauen | Start mit 0/100. Je +25 für erfolgreiche Abwehr, umkämpften Wegpunkt oder bestätigte Partnerhilfe. Jede Kategorie pro Figur mit eigener Sperre von 5 s. Überschuss verfällt. | Vier Segmente, kurze Nennung der auslösenden Aktion. |
| Anlegen | Lebend, handlungsfähig, 100 verfügbar, keine Sperre. Begehbares Zentrum auf eigener Ebene in höchstens 12 Studs Entfernung, freie Sicht und zwei getrennte Ausgänge. | Radius 18 Studs, Achse, freie Abschnitte und erwartete Überlappung in Vorschau. |
| Bestätigen | 100 reservieren. 1,5 s Vorwarnung. Bewegung zu Fuß erlaubt. Angriffe oder Ausweichen währenddessen nur nach Aufgabe der Vorbereitung. | Handbewegung, ruhige Umrisslinie und Restuhr. Vor Ablauf keine Regelwirkung. |
| Wirken | Nach erneuter Ortsprüfung alle 100 abbuchen. 8 s gemeinsame Wirkung. Persönliche Resonanzgewinnung bleibt ausgesetzt. | Durchgezogene Grenze, eindeutige Innenmuster, sichtbarer Ausgang und Restzeit. |
| Abklingen | Anschließend 20 s persönliche Sperre ohne Aufladung. Andere Aktionen bleiben verfügbar. | Linien ziehen sich zurück. Anzeige der Sperre separat von A und B. |

Eine Parade oder ein wirksam geminderter gegnerischer Angriff zählt als Abwehr. Mehrere Teiltreffer eines Angriffs ergeben höchstens ein Ereignis. Ein Wegpunkt braucht eine aktiv bekämpfte Gefahr und eine neue abgeschlossene Sicherung. Hin- und Herlaufen über denselben Rand bringt nichts. Hilfe erfordert tatsächliche Gefahr und Annahme durch die begünstigte Person, etwa eine abgeschlossene Rettung. Eine Handlung zählt nur einmal, bei Überschneidung zuerst Hilfe, dann Ziel, dann Abwehr. Kein Ertrag aus Untätigkeit, eigenem Schaden, bloßen Treffern oder Käufen.

**Soloprobe.** Bei 0 s einen Stoß blocken, bei 3 s einen bedrohten Stand sichern, bei 6 s parieren und bei 11 s erneut abwehren. Das ergibt 25 + 25 + 25 + 25. Auch vier Abwehren im Abstand von jeweils mindestens fünf Sekunden reichen. Für die Übung sind wiederkehrende angekündigte Stöße erforderlich. Der Abschluss bleibt ohne Entfaltung möglich. Beim Neustart des Versuchs die Leiste leeren, innerhalb eines zusammenhängenden Einsatzes erhalten. Keine Übernahme ins Duell.

### Abbruch und Rückzahlung

- Vor Bestätigung frei abbrechen. Bei ungültigem Boden, fehlenden Ausgängen, technischer Ablehnung oder unerlaubter Kollision die gesamte Reservierung freigeben. Keine Sperre.
- Nach Bestätigung kosten freiwilliger Abbruch oder ein gegnerischer wirksamer Schub im Vorlauf 25, die übrigen 75 kommen zurück. Ein gewöhnlicher Treffer reicht dafür nicht. Bei gleichzeitigem Schub und Wirkeintritt zuerst die Unterbrechung an der letzten Vorlaufgrenze prüfen.
- Während der Wirkung darf jede Person austreten. Gebundene Ladungen verfallen, verbrauchte Felder bleiben verbraucht. Die Zone bleibt bestehen, solange die auslösende Person handlungsfähig am Gefecht teilnimmt. Bei Ausfall oder Trennung sofort schließen. Eine bereits gestartete Wirkung wird nie erstattet. Die Sperre beginnt beim tatsächlichen Ende.
- Für den letzten Zeitpunkt gilt ein halboffenes Intervall. Bei Start 10,0 ist die Regel ab 10,0 aktiv und ab 18,0 beendet. Eine bei 18,0 eintreffende Kugel erhält keinen Effekt mehr.

## Individuelle Geometrie und Gegenentscheidungen

Die ersten drei Einträge sind die Slice-Auswahl. Alle anderen gehören zum Vollspiel. Für jede Zeile gelten insbesondere 100 Resonanz, 1,5 Sekunden Vorwarnung, 8 Sekunden Wirkung und 20 Sekunden anschließende Sperre. Vor Bestätigung muss die jeweilige Geometrie auf dem Boden vollständig erreichbar sein.

| ID und Figur | Raumregel und Auslösung im Feld | Visuelles Minimum und Gegenaktion |
| --- | --- | --- |
| R01 [[Eliyahu]] · Fenster der Dämmerung | Ein Streifen schwenkt in vier Sekunden von links nach rechts und anschließend zurück. Je Durchgang wird das erste querende Geschoss außerhalb der Kerbe abgefangen. Ein stumpfer Bodenstoß passiert. | Zwei Lamellen, Richtung und Lücke markieren. Mit schwachem Geschoss verbrauchen oder die Kerbe anvisieren. |
| R02 [[Emet]] · Hof der Lasten | Eine ruhende Figur härtet in 1,5 Sekunden eine Kachel in drei gleichen Stufen. Nach einem verhinderten Schub bleibt diese Kachel für alle verbraucht. | Drei Kerben, danach Bruchlinie. Durch Positionswechsel aus der Ruhe bringen oder Schutz mit kleinem Stoß verbrauchen. |
| R03 [[Azriel]] · Gang der zweiten Wege | Zwei begehbare Rahmen, je 8 Studs vom Zentrum entfernt. Mit bewusster Aktion einmal je Person zum Gegenstück wechseln. Blockierter Ausgang verbraucht den Versuch nicht. | Rechtecke und Belegungsstrich. Ausgang besetzen oder am sicheren Rand warten. Keine erzwungene Bewegung. |
| R04 [[Liora]] · Offene Konstellation | Zwei aufeinanderfolgende nummerierte Scheiben berühren. Nächstes eigenes Geschoss folgt ihrer Achse mit 25 % zusätzlicher Reichweite. Einmal je Person. | Drei Scheiben, nur die aktuelle Schusslinie sichtbar. Quer austreten. Wände bleiben wirksam. |
| R05 [[Nahar]] · Umkehrhafen | Zwei Rinnen verlängern gerichtete Schritte um 25 %. Umkehr bei Sekunde 4, Warnung ab Sekunde 3. Bereits begonnene Schritte behalten ihre Richtung. | Pfeilkerben und Uhr. Mittelweg zu Fuß nutzen. Kein automatischer Sog. |
| R06 [[Tirza]] · Brücke im Takt | Alle zwei Sekunden wird die nächste von drei Fugen aktiv. Wer sie im ersten halben Sekundenfenster quert, erhält einen Seitenschritt um 3 Studs ohne Schutzzeit. Nur eine Ladung gleichzeitig. | Vorlaufbalken je Fuge. Landeseite bewachen, Takt auch ohne Ton erkennen. |
| R07 [[Oren]] · Hang ohne Gipfel | Drei aufeinanderfolgende Linien in gleicher Richtung überqueren. Der nächste leichte Treffer schiebt 3 Studs, dann Ladung verbraucht. Umkehr vor Abschluss löscht den Fortschritt. | Linien und drei Stufen am Fuß. Querbewegung erzwingen. Schubschutz bleibt wirksam. |
| R08 [[Mira]] · Versetzte Kreise | Auf markierten Bögen per Kontextwahl den nächsten normalen Ausweichschritt tangential statt gerade ausführen. Gleiche Kosten, Dauer und Reichweite. | Zwei Ringe mit Vorschau der Landung. Am Speichenübergang abwarten. |
| R09 [[Keren]] · Garten der Seitenwinde | Geschosse knicken bei der ersten Fahne um 30 Grad zur markierten Seite ab. Keine weitere Umlenkung durch eine zweite Fahne. | Fächer und geknickte Spur. Zwischen Fahnen oder über den Boden angreifen. |
| R10 [[Aviv]] · Saal der Varianten | Pro Feld die erste Art aus Schritt, Schutz oder Angriff merken. Eine andere Art auf demselben Feld spendet einmal einen Rückschritt um 3 Studs ohne Schutzzeit. Danach Feld verbraucht. | Zwei Muster und Aktionssymbol. Die Kombination selbst abschließen oder den Bereich wechseln. |
| R11 [[Dalia]] · Bucht der losen Seile | Drei Poller mit zwei Strecken. Jede stoppt den ersten Sprint auf Gehgeschwindigkeit für eine Sekunde. Nachher hängt sie durch. | Gespannte und gebogene Linien unterscheiden. Zu Fuß überqueren oder bewusst zuerst auslösen. |
| R12 [[Sivan]] · Webstuhl des Morgens | Block auf Punkten speichert einen Faden. Auf Streifen verhindert er einmal einen Schub. Musterwechsel nach vier Sekunden mit einer Sekunde Vorlauf. | Punkt, Streifen und Knoten. Auf demselben Muster angreifen oder durch den Wechsel locken. |

## Dimensionskollision und Wechselwirkung

Die Figuren bleiben auf ihrer Ebene. Zwei Kreise gleicher Höhe bilden bei weniger als 36 Studs Abstand eine schraffierte neutrale Linse. Bei Berührung ohne Fläche entsteht keine Linse. Auf getrennten Stockwerken gilt jeweils nur die lokale Regel. Im Schnitt ruhen beide Zusätze. Bereits bezahlte Aktionen werden nicht rückgängig gemacht. Grundkampf, Bewegung, LP und Uhren laufen weiter. Bei vollständig deckungsgleichen Kreisen bleiben beide für die gemeinsame Zeit neutral. Frühere Wirkung lebt nach Ende der anderen nur für die verbleibende Zeit wieder auf.

Ein neuer Kreis, der als dritter in einen bereits verbundenen Überlappungsbereich eingreifen würde, wird vor Zahlung abgelehnt. Bei drei zeitgleichen konkurrierenden Anträgen am selben Ort alle drei ablehnen. Auch bei einer Kette aus drei verbundenen Kreisen diese Grenze anwenden. Zwei räumlich getrennte Paare sind zulässig. Keine Priorität durch höhere Bildrate oder bezahlte Ausstattung.

| Fall | Entscheidung |
| --- | --- |
| R01 trifft R02 | Ein Geschoss im Schnitt passiert den Streifen und verbraucht ihn nicht. Eine Kachel im Schnitt lädt dort nicht weiter. Ihre zuvor erreichte Stufe bleibt gespeichert. |
| R03 trifft R01 | Liegt ein Rahmen im Schnitt, ruhen beide Enden. Ein Wechsel darf keine neutrale oder gesperrte Position erzwingen. |
| R04 aus einer Zone trifft später R09 | Das bereits ausgerichtete Geschoss behält die Reichweite. Erst eine spätere gültige Fahne außerhalb der Linse kann seinen Kurs einmal ändern. |
| R02 trifft R12 | Im Schnitt nur Grundabwehr. Bei echtem Austritt verfällt der Faden. Verbrauchte Kacheln kehren nicht zurück. |
| Gleichzeitige Ansprüche auf einen Platz | Bei exakt gleichzeitigen Wechseln zum selben Ausgang beide dort ablehnen, keinen Versuch verbrauchen. Gleichzeitige Schutzansprüche teilen die einmalige Schutzwirkung im gleichen Entscheidungszeitpunkt, danach ist sie verbraucht. |

## Darstellung, Synchronität und Prüfauftrag

Die Inszenierung führt von den Händen zur Bodenkontur. Ein kurzer Klang und optionale Vibration begleiten den Wechsel. Kein Schnitt, keine fixierte Kamera. Auf ruhiger Stufe entfallen Nachbilder, schnelle Lichtwechsel und Partikel. Die Schraffur „Neutral“, Zeit, Eingänge, Gegenrichtung und freie Wege bleiben auch in Graustufen lesbar.

Nach [[Technical Feasibility Report]] bestätigt der Server Ort, Kostenvorgang und Revision. Alle sehen dieselbe Start- und Endzeit. Bei spätem Beitritt nur die Restphase mit Verbrauchsstand darstellen. Nachgeholte Nachrichten dürfen weder neu kassieren noch verbrauchte Plätze öffnen. Keine Warnung auf Basis eines unsichtbaren Partikeleffekts voraussetzen. Bei zu später Anzeige die betroffene Begegnung als Fehlversuch in der technischen Prüfung erfassen.

Prüfreihenfolge auf schwachem Mobilgerät, zunächst einzeln und dann mit vier Personen. Erst R01 und R02 ohne Schmuck, danach R03 mit blockiertem Ziel, vollständig deckungsgleiche Kreise, Ausfall der auslösenden Person und Wiederbeitritt. Je Sicht die verbleibende Warnzeit, sichtbare Ausgänge, Bildzeit und abweichenden Verbrauch protokollieren. Bei Überlast zuerst Schmuck zurücknehmen, dann Arenadichte oder Zahl unabhängiger Effekte senken. Ein fehlender Gegenweg, doppelter Abzug oder unsichtbarer Zustand blockiert die Freigabe.
