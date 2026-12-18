---
phase: 2
tags: [sefirot, design, gestaltung]
status: in Prüfung
---
# Art Direction Bible

[[Master Game Design Document]] · [[Cultural Integrity Report]]

[[World Design Bible]] · [[Figurenbögen]] · [[Audio Design Document]] · [[Performance Requirements]]

## Verbindliche Richtung für spätere Entwürfe

Die Welt sieht aus, als könne ihre Crew jeden Gegenstand mit gewöhnlichem Werkzeug wieder öffnen. Eine gebrochene Kante, eine gut sichtbare Fuge und das Ersatzteil erzählen den Zweck. Große Flächen bleiben matt. Ein schmaler Glanzstreifen kennzeichnet die bewegliche Kante. Überhöhung entsteht im Schwung einer Pose und im überraschenden Maßstab einer Maschine. Dies gilt für Figuren, Orte und Benutzeroberfläche.

## Farb- und Materialbuch

Die Werte sind sRGB-Vorgaben für Entwürfe. Im endgültigen Licht und im jeweils gerenderten UI muss der Kontrast erneut gemessen werden. Das erste Muster pro Zeile gehört der großen Fläche, das zweite dem Bauteil, das dritte einem lokalen Akzent. Kampfwarnungen behalten stets ihre eigene Kontur.

| Region | Grundton | Bauteil | Akzent | Material, Licht und räumliches Merkmal |
|---|---|---|---|---|
| Glasreede | #325667 | #C9DCD6 | #E9AB45 | Gekalktes Holz, gebrannte Keramik, heller Morgennebel hinter den Masten |
| Tonterrassen | #884F40 | #DFA979 | #62969A | Lufttrocknender Ton mit breiten Daumenspuren, weiche Schatten unter Regalen |
| Doppelpass | #394556 | #9EA8AC | #E6B25A | Dunkler Stein und helle Seile, Licht fällt zwischen zwei Ebenen |
| Wolkenwarte | #49517A | #D3DEE8 | #D6905F | Mattes Blech mit Lochblenden, wandernde diffuse Lichtfenster |
| Rückstromdelta | #285754 | #A6C19A | #E6C375 | Kork und Schilf, gedämpfte Reflexe unter Pontondächern |
| Saitenhang | #484954 | #B9AEA2 | #D06D47 | Schieferbruch und Holzrollen, schmale helle Gratlinien |
| Kreidehöfe | #606855 | #E7DFC9 | #648899 | Kalkflächen und dunkle Schreibplatten, weiche Baumkronenschatten |
| Lose Bucht | #303F59 | #A07663 | #E5BE83 | Matte Eisenbänder und belegte Pfähle, tiefes Seitenlicht über ruhigem Wasser |

**Umgebungsregel.** Ein großes Fernziel pro Blickachse, eine mittlere Landmarke an der Abzweigung und ein lokaler Griff am Ziel. Dachkanten führen zur nächsten Öffnung. In der Glasreede zeigt die abgesenkte Kranspitze auf den Platz. Eine geöffnete Keramikblende markiert den Weg zurück. Pflanzen und Seile dürfen keine Gegnerkontur vortäuschen. Nebel hinter dem Wegbeginn halten.

## Form, Proportion und Animation

- Erwachsene Figuren als stilisierte Volumen mit ungefähr fünfeinhalb Kopfhöhen entwickeln. Hände etwas größer für lesbare Griffe. Ein gemeinsames neutrales Bewegungsskelett als Entwurfsbasis. Körperform, Hautfarbe und Gesichtsprofil bestimmen keine Fraktion oder moralische Rolle.
- Jede Figur besitzt eine erkennbare Außenkante, ein Werkzeug und eine wiederkehrende Handbewegung aus [[Figurenbögen]]. Silhouetten zuerst als schwarze Flächen bei kleiner Bildschirmgröße vergleichen. Ausrüstung darf das ablesbare Volumen einer Aktion nicht vergrößern.
- Eine Bewegung beginnt mit Lastverlagerung über dem Standfuß. Werkzeug und Schulter folgen. Beim Kontakt stoppt die feste Kante, lose Stoffteile schwingen aus. Der folgende Rückweg zeigt das Ende der Trefferwirkung. Vorhaltezeiten aus [[Combat Design Document]] haben Vorrang. Keine zusätzliche Pause für filmische Wirkung.
- Architektur folgt der Last. Pfosten stehen unter Querträgern, Seile laufen durch Rollen, eingesetzte Reparaturstücke haben andere Maserung. Ein zugänglicher Steg hat eine durchgehende Laufkante. Gefahrenräume bieten vor dem Eintritt Sicht auf die erste Deckung.

## Warnsprache und Oberfläche

| Bedeutung | Form und Text | Farbrolle |
|---|---|---|
| Gefahr | Bogen mit Richtungspfeil und ablaufenden Kerben, bei abwehrbarer Wirkung durchgehend, sonst unterbrochener Rand und „Ausweichen“ | Koralle #FF765B auf dunkler Unterlage |
| Nutzbarer Weg | Offene Doppelklammer mit Fußsymbol und Verb | Türkis #63E5D2 |
| Hilfe | Zwei versetzte Hände mit Zielname | Helles Blau #9FCBFA |
| Neutrale Überschneidung | Diagonale Schraffur, Außenkontur und „Neutral“ | Hellgrau #D8DEE8 |
| Neue Entscheidung | Zwei nebeneinanderliegende Werkzeugkarten mit je einer unmittelbaren Folge | Bernstein #F3C563 |

Texte in einer für den späteren Einsatzzweck lizenzierten serifenlosen Schrift mit offenen Buchstabenformen, unterscheidbarem I, l und 1 sowie deutschen Sonderzeichen. Normalschnitt für Dialog, halbfett für Aktionen, Ziffern mit gleicher Breite für Zeiten. Keine nachgeahmte hebräische Schrift. Auf #132534 liegt Text in #F5F1E8. Fließtext im Entwurf bei etwa 18 logischen Pixeln beginnen, bei vergrößerter Darstellung umbrechen. Mehrzeilige Texte bleiben im persönlichen Logbuch erreichbar. Die Partie läuft beim Lesen weiter. Keine Entscheidung hinter einem automatisch ausblendenden Hinweis verstecken.

## Licht, Effekte und Kamera

Die Kamera bleibt während des Kampfes frei hinter der Figur. Boden, Gegnerwerkzeug und Fluchtrand müssen zugleich sichtbar sein. Wird die Sicht durch einen Pfosten blockiert, zunächst die nahe Kulisse zurücknehmen. Kein automatischer Blickwechsel zu entfernten Gegnern. Beim Boss die Pendelrichtung auch auf dem Boden markieren. Den Abschluss darf ein optionaler weiter Blick auf die Fähre rahmen, sobald niemand mehr ausweichen muss.

Entfaltungen zeigen zuerst die Handpose, dann die Regelkontur und zuletzt wenige Materialfragmente. Eliyahus Licht läuft an einer Kerbe aus, Emets Kacheln heben nur die Deckkante, Azriels Rahmen zeigen die Austrittsrichtung. Die neutrale Linse überdeckt Schmuckeffekte. Auf reduzierter Stufe entfallen Funken, Kamerazittern, Nachbilder und schnelle Helligkeitswechsel. Alle Hinweise brauchen eine statische Form. Keine heiligen Buchstaben, kultischen Gegenstände oder zur Zielmarkierung verschmolzenen Sterne.

## Briefings für eine spätere 3D-Erstellung

Die folgenden Angaben sind visuelle Aufträge für künftige Originalmodelle. Bezugseinheit ist die Höhe H der aufrecht stehenden Spielfigur. Maße dienen dem Größenvergleich im Entwurf und legen keine Trefferflächen fest.

| Objekt | Volumen und getrennt bewegliche Teile | Prüfung aus der Spielkamera |
|---|---|---|
| Stegmodul | Rechteckige Bohlenfläche, im Entwurf drei H breit, seitliche halbhohe Pfosten, ein austauschbares Brett mit zwei Haltebändern. Boden und Geländer separat. | Zwei Figuren passieren einander, Kamera bleibt vor dem Dach frei. |
| Winde | Hüfthoher Sockel mit matter Rolle auf horizontaler Achse. Seitlich versetzte Kurbel, heller Abrieb hinter dem Rad, getrennte Kreidetafel. | Eingesetzte Rolle und gesicherte Markierung ergeben zwei klar verschiedene Silhouetten. |
| Spulenkäfer | Etwa kniehohe breite Trommel, zwei Seitenscheiben und abgewinkelte Stützen. Die Achse bleibt beim Rollen waagerecht. | Seitenansicht zeigt die Drehung, Vorderansicht die Bewegungsrichtung. |
| Segelläufer | Knapp körperhoher dreieckiger Stoffrahmen über zwei Kufen. Mast, Tuch und Kufen getrennt. Das Tuch spannt sich vor dem Anlauf. | Auch im Gegenlicht klar vom runden Käfer zu unterscheiden. |
| Kippkran | Dreieckiger Sockel, Ausleger in etwa vier H Höhe, Gegengewicht und frei hängender stumpfer Lastkörper. Getrennte Achsen für Drehen, Kippen und Pendeln. Drei mechanische Verschlüsse am Fuß, jeweils mit eigener Sperrklinke. | Das gefährliche Ende bleibt am Schatten erkennbar. Die offene Klinke ist vom Boden aus sichtbar. |
| Trio | Drei getrennte Figurenstudien von vorn, seitlich und hinten in Ruhe und vor Kontakt. Stab und Laterne für Eliyahu, versetzte Platten für Emet, Hakenstab und offene Rahmen für Azriel. | Jede Figur bleibt im Schattenriss und ohne Partikel erkennbar. |

Pro Briefing zuerst eine untexturierte Formstudie, danach Farbfassung und reduzierte mobile Ansicht vergleichen. Herkunft und Rechte jedes späteren Modells und jeder Textur nach [[Kontextquellen]] H18–H25 dokumentieren. Keine Kopie von Museumsobjekten, Vorlagen anderer Spiele oder realen Menschen.
