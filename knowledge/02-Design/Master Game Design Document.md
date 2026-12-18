---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, phase2]
---
# Master Game Design Document

[[Dashboard]] · [[Executive Summary Phase 2]] · [[Production Roadmap]] · [[Risk Register]]

## SEFIROT – Realms of Eternity

**Produktentscheidung für die Konzeptprüfung** · Ein zugängliches, anspruchsvolles Action-RPG für eine bis vier Personen. Die Besatzung einer Fähre erkundet acht miteinander verbundene Arbeitsorte. Nach einem Sturm melden zwei intakte Fahrpläne verschiedene Wasserstände. In jedem Gebiet muss die Crew einen gefährlichen Mechanismus verstehen und anschließend mit den Folgen ihrer Entscheidung weiterreisen.

## Was die erste Minute verspricht

Vom Anleger aus sieht man den Schatten eines Krans. Zwei Tafeln springen gleichzeitig in entgegengesetzte Richtungen. Auf dem Boden wandert schon der Bogen, den das Pendel gleich nehmen wird. Ein Schritt an die Seite genügt. Später im Kampf kann Emet stehen bleiben und den Boden härten. Dann kann auch jemand anders diese sichere Kachel zuerst verbrauchen.

**Zielgruppe als Hypothese.** Menschen, die kurze gemeinsame Abenteuer und verständliche, anspruchsvolle Duelle suchen, auch auf einem Telefon oder ohne feste Gruppe. Einfache Grundaktionen und sichtbare Zeitfenster erlauben einen Einstieg ohne Genrekenntnis. Vertiefung entsteht durch Position, Timing, Aufgabenverteilung und den Zeitpunkt einer Regeländerung. Keine Alters- oder Plattformfreigabe vor konkreter Inhaltsprüfung.

| Produktversprechen | Sichtbare Entscheidung | Woran es scheitern würde |
| --- | --- | --- |
| Gefahr lesen | Bleiben, queren, schützen oder ablenken | Nur wer einen Effekt kennt, erkennt die Trefferfläche |
| Den Raum gemeinsam verändern | Entfaltung so platzieren, dass die Crew den Vorteil vor der Gegenseite erreicht | Der Auslöser gewinnt automatisch |
| Die Reise hinterlässt Spuren | Werkzeug wählen und auf dem Rückweg die eigene Folge entdecken | Beide Wege unterscheiden sich nur im Text |
| Ohne Pflichttermine zurückkehren | Mit anderem Zweig, anderer Crew oder neuer Route spielen | Wer pausiert, verliert Zugang, Stärke oder bereits Erreichtes |

## Ablauf und Grenzen

Erkunden → Gefahr lesen → kämpfen oder umgehen → sichern → zwischen nachvollziehbaren Folgen wählen → zur Fähre zurückkehren. Die stärkste Entscheidung dauert Sekunden, eine erste Reise etwa eine halbe Stunde. [[Spielverlauf]] beschreibt fünf Minuten bis zum Endgame. Nach der Glasreede führen die Tonterrassen zum Doppelpass oder das Rückstromdelta zum Saitenhang. Beide Wege treffen an der Wolkenwarte zusammen. Kreidehöfe und Lose Bucht führen zur Auflösung. Der andere Zweig bleibt besuchbar.

**Besetzung im Vollspiel.** Eliyahu, Emet und Azriel beginnen die Reise. Nach dem ersten Abschluss sind alle weiteren Figuren im Lager als spielbare Rollen ohne Kauf zugänglich. Ihr persönliches Kapitel liefert Kontext und eine neue Perspektive. Im freien Übungshof des Vollspiels lässt sich jede Rolle von Beginn an testen. Ein Auftritt in der Geschichte ist unabhängig von der Wahl des Spielers. Im Slice bleiben genau die drei Startfiguren verfügbar.

**Fortschritt.** Hauptweg vollständig solo, zehn Spielstunden als Beobachtungsraum und keine Mindestdauer. Drei Lernpunkte nach dem Grundkurs genügen bereits für einen vollständigen Pfad. Spätere Punkte speichern Alternativen. Der aktive Höchstwert bleibt drei. PvP ist später einvernehmliches 1v1 oder 2v2 mit gleicher Auswahl. Das erste überprüfbare Produkt ist die [[Vertical Slice Specification]]. Sämtliche Balance-, Zeit-, Kosten- und Leistungswerte sind ungetestete Annahmen.

## Verbindliche Lesereihenfolge bei Konflikten

| Entscheidung | Führendes Dokument | Ergänzung |
| --- | --- | --- |
| Lieferumfang und Gegnerablauf | [[Vertical Slice Specification]] | [[Spielverlauf]] |
| Treffer, Ausdauer und Unterbrechung | [[Combat Design Document]] | [[Character Design Bible]] legt die spezifischen Grundaktionen fest |
| Zweigwirkung | [[Skill Tree Design Document]] | [[Economy Design Document]] bestimmt Budget und Freischaltungen |
| Zonen und Überschneidungen | [[Realm System Design Document]] | [[Multiplayer Design Document]] regelt Sitzung und Ausfall |
| Wege, Bewohner und Ursachen | [[World Design Bible]] | [[Narrative Design Document]] und [[Figurenbögen]] |
| Darstellung, Ton und Eingaben | [[Art Direction Bible]] | [[Audio Design Document]] und [[UI UX Design Document]] |
| Laufzeit und Daten | [[Technical Design Document]] | [[Security Architecture]] und [[Studio MCP Inventar]] |
| Messung und Freigabe | [[Performance Requirements]] | [[Testing Strategy]], [[Risk Register]], [[Production Roadmap]] |

Die spezifischere Regel ersetzt nur den genannten Teil. Knoten ändern A und die beschriebene Interaktion mit B. Sie ändern niemals den Preis einer Entfaltung. Bei einem Konflikt mit Sicherheits- oder Kulturgrenzen wird der Entwurf zurückgestellt. Vor Umsetzung muss die Entscheidung in allen betroffenen Dokumenten nachvollziehbar sein.

## Übernahme der Forschung

Ausgangspunkt sind die 91 Notizen von Git-Stand 01d476c. Die bestehenden Notizen bleiben Referenzen. [[Executive Summary]] beschreibt den damaligen Forschungsumfang. Die folgenden Entscheidungen beziehen alle zwölf Abschlussberichte ein.

| Beleg und Grenze | Konsequenz für Phase 2 |
| --- | --- |
| [[Scientific Research Report]] und [[Mythology Research Report]] unterscheiden Textschichten und spätere Auslegung. P13 und P16 erzählen Verschiedenes. | Emets eigene Stimme, Arbeitsrecht und Aufgaben sind Fiktion. Die zehn Sefirot bilden keine Kauf- oder Fortschrittsstufen. |
| [[Historical Research Report]] und [[Cultural Integrity Report]] dokumentieren lokale Vielfalt und Risiken. | Geografie und Berufe steuern die Silhouette. Keine kopierten Sakralräume, Stimmen oder Personen. Der Titel bleibt prüfpflichtig. |
| [[Competitive Analysis Report]] und [[Social Media Intelligence Report]] zeigen Spannungen um PvP, Lesbarkeit und Fehlentscheidungen. Die Stichprobe erlaubt keine Häufigkeitsschätzung. | Freiwillige Arena, Rückmeldung nach einer Abwehr, vollständig erstattbare Wahl. Kein aus Aufrufen abgeleitetes Bindungsziel. |
| [[Character Concept Bible]] und [[Legendary Abilities Bible]] liefern zwölf Rollen und beidseitige Raumregeln. | Probe und Freischaltung getrennt. Pro Zweig zwei alternative Enden. Die ursprüngliche Abfolge mit Übung bleibt erhalten. |
| [[Worldbuilding Research Report]] und [[Technical Feasibility Report]] liefern Routen und erste Belastungsszenarien. | Die Frachtwahl erzeugt die Licht- oder Stoffmarkierung. Für den Slice ersetzt 4er-Koop die frühere 4-gegen-4-Probe. |
| [[Research Gap Analysis]] und [[Executive Summary]] nennen unsichere Lesarten, Geräte und Rechte. | [[Risk Register]] weist die offenen Prüfungen konkreten Rollen und Entscheidungspunkten zu. |

**Auswahl aus dem [[Mechanikenkatalog]].** M02, M07, M08, M15, M16 und M17 stehen als Rückmeldung, Übung, Erstattung, Votum, Fehlerhinweis und Abrieb in der ersten Reise. M01 und M09 bleiben der Duellplanung vorbehalten. M20 ist auf ein festes Zeichen reduziert. M03–M06, M10–M14 sowie M18–M19 bleiben Vorschläge. Einzelne Figuren können verwandte Handlungen anbieten, ohne dass daraus ein weiteres allgemeines System entsteht.

## Entscheidung nach dem ersten Versuch

In einer ersten qualitativen Runde je Gerätetyp fünf neue Testende vorsehen. Fragen erst nach dem Durchlauf stellen. Mindestens vier je Gruppe sollen den sicheren Ausweg, eine Zweigschwäche und die Folge der Frachtwahl ohne Hilfe zeigen können. Eine übersehene Gefahr mit reproduzierbar fehlender Anzeige blockiert unabhängig von der Quote. Eine kleine Stichprobe dient dem Auffinden von Problemen, sie belegt keine allgemeine Akzeptanz. Nur nach dokumentierter Prüfung von Zugänglichkeit, Rechten, Integrität und Technik über weitere Regionen entscheiden.
