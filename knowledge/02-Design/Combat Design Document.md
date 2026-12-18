---
phase: 2
status: in Prüfung
tags: [sefirot, design, kampf]
---
# Combat Design Document

[[Master Game Design Document]] · [[Spielverlauf]] · [[Realm System Design Document]] · [[Economy Design Document]]

## Die Entscheidung vor jedem Treffer

Ein Seil spannt sich über dem Kai. Stelle ich mich vor die Person an der Winde, weiche ich seitlich aus oder spare ich Kraft und verlasse den markierten Bogen zu Fuß? Erfolg soll an der erkannten Absicht hängen. C21–C24 in [[Social Media Intelligence Report]] motivieren frühe Rückmeldung zum Abwehrtiming. Die Zahlen sind ungetestete Vorschläge für Papierproben. Zeiten in Sekunden, Distanzen in Studs.

**Startzustand** je Figur 100 Lebenspunkte (LP), 100 Ausdauer, 0 von 100 Resonanz. Grundangriff, Abwehr, Ausweichen und Fortbewegung sind gemeinsam. Dazu kommen genau zwei aktive Figurenaktionen A und B, eine Passive und eine Realmentfaltung. Der gewählte Lernzweig modifiziert A. B bleibt auch ohne Lernpunkte verfügbar. Für die individuelle Wirkung gilt das jeweilige Figurenblatt.

| Handlung | Vorlauf / Wirkung / Erholung | Ausdauer | Entscheidung und Grenze |
| --- | --- | ---: | --- |
| Leicht | 0,25 / 0,10 / 0,35 | 0 | 10 Schaden bis 6. Ein Ziel pro Schlag nur einmal treffen. |
| Schwer | 0,65 / 0,15 / 0,60 | 15 | 18 Schaden bis 7. Offene Ziele bis 3 zurückschieben. |
| Abwehr halten | sofort bis zum Lösen | 15 je geblocktem Einschlag | Vordere 120 Grad schützen. Erste 0,18 nach neuem Ansetzen erlauben eine Parade. |
| Ausweichen | 0,05 / 0,25 / 0,30 | 20 | 6 in gewählter Richtung, nur während der Wirkung gegen Treffer geschützt. Feste Hindernisse stoppen den Schritt. |
| A | Standard 0,35 / 0,15 / 0,35 | 15 | 6 Abklingzeit ab Bestätigung. Schnelle Rollenentscheidung. |
| B | Standard 0,55 / 0,20 / 0,45 | 25 | 10 Abklingzeit ab Bestätigung. Größere räumliche Verpflichtung. |
| Entfaltung | 1,5 / 8 / 20 Sperre nur für Entfaltung | 0 | 100 Resonanz nach [[Realm System Design Document]]. |

Die Wirkungsspalte für A und B beschreibt die Freigabe, anhaltende Felder haben eigene Dauern. Ausdauer erholt sich mit 15 pro Sekunde nach einer Sekunde ohne Verbrauch und außerhalb gehaltener Abwehr. Der letzte Verbrauch startet diese Wartezeit neu. Bei leerer Leiste bleiben Gehen, leichter Schlag und Rückzug möglich. Sprint endet beim Angriffsstart und verbessert den Schaden nicht. Während des Gefechts keine automatische LP-Erholung. Vor dem nächsten unabhängigen Gefecht am gesicherten Rastpunkt voll auffüllen.

## Bewegung und Trefferprüfung

Vorläufiges Laufmodell in Studs je Sekunde. Gehen 12, Sprint 18 bei 8 Ausdauer pro Sekunde, gehaltene Abwehr 6. Sprint und Regeneration schließen sich aus. Bei null endet der Sprint. Eine erneute Aktivierung erfordert 8 Ausdauer. Bei 20 verbleibenden Punkten sind damit 2,5 s Sprint oder ein Ausweichschritt möglich. Ein durchbrochener Bodenkorridor der Breite 6 verlangt aus der Mitte etwa 3 Studs plus Körperradius bis zur sicheren Seite. Mit angenommenen 1,5 Studs Radius reichen rechnerisch 0,375 s Gehzeit. Den zeitlichen Rest für Erkennen, Eingabe und Netz am Gerät prüfen.

Für jeden Angriff den Körper als aufrechte Kapsel mit unveränderlicher Spielfläche behandeln. Ausrüstung und Animation dürfen sie nicht vergrößern. Leicht verwendet einen 80°-Bogen, schwer 65°, jeweils in der bei Freigabe fixierten Richtung. Entfernung bis zur nächsten Kapselkante, freie Strecke und Höhenüberlappung sind erforderlich. Bei schnell bewegten Objekten die Strecke zwischen vorheriger und aktueller Position schneiden, damit dünne Ziele nicht übersprungen werden. Erste massive Deckung beendet die Flugbahn. Pro Angriff und Ziel genau ein Ergebnis speichern. Bei zeitgleicher Ausweichphase und Kontakt gilt das halboffene Fenster vom Beginn einschließlich bis zum Ende ausschließlich. Eine Parade wirkt nur gegen frontal abwehrbare Treffer.

Flugkörper ohne Einzelwert bewegen sich mit 24 Studs je Sekunde. Sofern kein expliziter Anschluss genannt ist, gelten für A und B die Standardzeiten. Eine längere Bewegung bindet bis zu ihrem Ende, die Erholung folgt anschließend. Ein gesetztes Feld bleibt selbstständig bestehen. Bei erneutem Druck innerhalb eines ausdrücklich beschriebenen Anschlussfensters darf nur dieser Anschluss ausgeführt werden. Eine Schubdistanz unter null wird auf null begrenzt.

## Zeitfolge, Kombinationen und Gegenwehr

- Eine Eingabe in den letzten 0,15 der Erholung darf die nächste Aktion vormerken. Ein Richtungswechsel ersetzt nur die Zielrichtung. Eine offene Zielvorschau lässt sich kostenlos schließen. Bestätigte Angriffe laufen inklusive Erholung durch. So bleibt ein verfehlter schwerer Schlag angreifbar.
- Leicht → leicht → schwer kostet 15 und verursacht höchstens 38 in 2,8 Sekunden. Die Treffer beginnen bei 0,25, 0,95 und 2,05. Kein Treffer erzwingt den nächsten. Nach dem zweiten leichten Schlag kann das Ziel ausweichen oder die schwere Bewegung parieren. Gegen seitliches Ausweichen ist eine Pause mit neuer Ausrichtung möglich.
- Ein präziser frontaler Block kostet 0 und verhindert Treffer und Schub. Erneute Parade frühestens 0,8 nach Beginn der letzten. Dazwischen gilt normaler Block. Bei weniger als 15 Ausdauer scheitert ein gewöhnlicher Block, die Leiste sinkt auf null und der Treffer gilt offen. Blockanzeige am eigenen Stand mit „früh“, „passend“ oder „spät“ gemäß M02 in [[Mechanikenkatalog]]. Keine Vorhersage des nächsten Angriffs.
- Beispiel mit vollem Budget. B → A → Schritt → Block verbraucht 75. Ein weiterer Schritt lässt 5. Für einen neuen Block fehlen 10, bei gelöster Deckung mindestens 1 + 10/15 ≈ 1,67 Sekunden ab letztem Verbrauch. Auf diese Lücke kann die Gegenseite spielen.
- Normale Treffer verursachen keinen Betäubungszyklus. Nur als Schub markierte offene Treffer brechen Vorläufe ab. Bereits verbrauchte Ausdauer und Abklingzeit bleiben gebunden. Die Entfaltung hat eine eigene Rückzahlung. Gleichzeitige gültige Einschläge aus demselben vorherigen Zustand auflösen, damit ein langsamer Bildschirm keinen Prioritätsnachteil erhält.

| Zustand | Wirkung | Gegenmittel und Ende |
| --- | --- | --- |
| Verdrängt | Bis 0,25 Kontrollverlust, unterbricht einen Vorlauf | Schutz oder Parade vorab. Nach dem Ende 2 Sekunden Schutz vor erneutem Schub. Kein Durchdrücken durch Wände. |
| Gebremst | Höchstens 20 % langsamer für bis zu 2 Sekunden | Ausweichen bleibt voll nutzbar. Nur stärkste Bremse zählt, erneute Anwendung verlängert nicht. |
| Geschützt | Nächsten gekennzeichneten Schub neutralisieren | Kleinen Stoß provozieren. Schutz verbrauchen, keine Addition gleicher Ladungen. |
| Markiert | Sichtbarer Hinweis auf ein Ziel oder einen Weg | Verfällt mit zugehöriger Aktion, kein Bonus auf Schaden, keine Sicht durch Wände. |
| Handlungsunfähig | Bei 0 LP keine Eingaben mit Kampfwirkung | Rettung im Koop, Neustart solo, Rundenende bei vollständigem Ausfall. |

## Schaden und Belastbarkeit

Trefferschaden = Grundwert × Deckungsfaktor. Faktor 1 offen, 0,25 geblockt, 0 pariert oder im geschützten Schritt. Intern Bruchteile behalten. Eine blockierte Kombination verursacht 9,5 bei 45 Ausdauerverbrauch. Zehn leichte offene Treffer reichen gegen 100 LP. Ohne jede Unterbrechung läge der letzte Einschlag bei 6,55 Sekunden. Der theoretische Dauerschaden aus leichten Angriffen beträgt 10 / 0,70 ≈ 14,3 LP pro Sekunde. Schwer erreicht 18 / 1,40 ≈ 12,9. Der Wert des schweren Schlags liegt in Reichweite, Schub und Unterbrechung. Diese Rechenwerte sind keine Prognose realer Duellzeiten.

Für spätere PvE-Proben die LP eines vergleichbaren Einzelgegners mit 1 + 0,70 × (Gruppengröße − 1) multiplizieren. Bei vier Personen ergibt das Faktor 3,1 und unter idealer gleichzeitiger Beteiligung 3,1 / 4 = 77,5 % der Solozeit. Keine Multiplikation von Trefferstärke oder Warnflächengröße. Sonderwerte im Begegnungsentwurf gehen vor. Mechanische Phasen, Laufwege und Rettungszeiten getrennt messen. Gruppengröße beim Start festhalten und beim nächsten Versuch neu bestimmen. Kein plötzliches Auffüllen bei Wiedereinstieg.

## PvE und Zusammenarbeit

Im Slice ist der Kippkran eine Maschine. Treffer auf freiliegende Bauteile schaffen Reparaturzeit. Große starre Maschinen werden nicht räumlich versetzt. Ein vorgesehener Schub kann an einem gekennzeichneten offenen Mechanismus stattdessen den nächsten Antrieb unterbrechen. Gefahren am Boden immer mit Richtung, Restzeit und begehbarem Ausgang anzeigen. Eine nicht blockbare Fläche braucht eine eigene durchbrochene Kontur und ausreichend Fußweg vor Wirkung.

Alle Figuren können sichern, schlagen und zurückweichen. Partnerhilfe ohne Sprachpflicht durch sichtbare Bestätigung. Ein stehendes Gruppenmitglied kann eine gefallene Person mit 3 Sekunden ungestörter Hilfe auf 40 LP zurückholen, einmal je Person und Gefecht. Bei Unterbrechung bleibt der Versuch erhalten. Scheitert die gesamte Gruppe, am letzten sicheren Stand beginnen. Verbindungsabbruch gilt nie als notwendiges Opfer für den Gruppenerfolg. Nach Rückkehr aktuelle Lage inklusive Gefahren anzeigen, bevor Eingaben gelten.

## Freiwillige Duelle im Vollspiel

M01 und M09 begrenzen das Risiko auf ausdrücklich angenommene 1v1 oder 2v2. Nur gleich große vollständig bestätigte Gruppen. Rückzug bis zum Start frei. Getrennte Arena, Start auf voller Gesundheit und Ausdauer mit leerer Resonanz, identischer Zweigtiefe und frei wählbaren Übungsfiguren. Keine Tränke, Teamtreffer, Wiederbelebungen oder Ausrüstungsboni. Alle Bodenregeln gelten symmetrisch. Wer zuerst zwei Runden gewinnt, gewinnt das Duell. Nach 120 Sekunden entscheidet der höhere Anteil verbleibender Team-LP, ausgeschiedene Figuren zählen mit null. Gleichstand oder gleichzeitiger vollständiger Ausfall ergibt Remis. Nach höchstens drei Runden ohne zwei Siege endet das Match unentschieden. Abbruch bei Trennung ohne Belohnung oder dauerhaften Verlust. Keine ungefragte Revanche.

Duelle getrennt von PvE auswerten. Rollenwechsel, Spiegelpaarungen, gemischte Geräte und bewusst koordinierte Doppelangriffe prüfen. Bei unausgeglichenen Ergebnissen zuerst Trefferlesbarkeit, Eingabeverlust, Reichweite, dann Kosten und erst zuletzt Schadenswerte isoliert verändern. Beobachten, ob Ausweichende nach dem ersten Schub tatsächlich handeln können. Gleiche Siegquote bei unspielbarer Kontrolle ist kein ausreichender Erfolg.

## Belastungsprobe für die drei Startfiguren

Grundlage sind [[Character Design Bible]] und [[Skill Tree Design Document]]. Alle Rechnungen vergleichen idealisierte Einzelereignisse. Wände, Fehlschläge und gegnerische Reaktionen senken den Nutzen. Die Annahmen sollen gerade die Fälle aufdecken, in denen eine fachlich richtige Wahl für die Spielenden wirkungslos aussieht.

### Eliyahu · Was kostet eine freie Schusslinie?

Die Grundform A schützt beim Verlassen der Spur für eine Sekunde vor einem Viertel der Verdrängung. Aus 3 Studs werden 2,25. Wer weniger als diese Restdistanz zur Kante hat, sollte ausweichen. Ein Ausgang muss deshalb auf der Vorschau erkennbar sein. B fängt innerhalb einer Sekunde ein gewöhnliches Geschoss. Bei einem angenommenen Treffer von 20 LP verhindert die Blende 20 für 25 Ausdauer. Ein gewöhnlicher Block verhindert 15 für 15 Ausdauer. Das Verhältnis beträgt 0,8 gegenüber 1,0 verhinderten LP je Ausdauer. Der zusätzliche Wert liegt im Schutz einer anderen Person und im Erhalt der eigenen Position.

Bei 01aL könnte ein Geschoss zugleich A, B und R01 kreuzen. Entlang der Flugbahn zählt nur der erste gültige Fang, bei identischem Schnittpunkt zuerst die persönliche Blende B, dann A, dann die gemeinsame Lamelle. Ein abgefangenes Geschoss ist verbraucht. Nur ein tatsächlicher Fang mit A verkürzt die verbleibende Zeit von B einmalig um 1 s. Vier gleichzeitig stehende Figuren dürfen aus einem Projektil keine vier Verkürzungen erzeugen. Gegenprobe mit einem langsamen Köder und einem zweiten gefährlichen Geschoss durchführen. Bei Gegnern ohne Projektile bleibt der Nutzen von B begrenzt. Deshalb muss auch der reine Grundkampf einen Soloabschluss erlauben.

### Emet · Wie viel Standfestigkeit bleibt?

Für einen eingehenden Schub von 3 ergeben die Passive nach Stillstand 2, die Standplatte 1,5 und Eliyahus Spur 2,25 Studs Restweg. Den kleinsten Restweg anwenden und nur den wirksamen Schutz verbrauchen. Bei Gleichstand zuerst die kürzer verbleibende Wirkung verbrauchen. Vollständiger Schutz durch R02 hat Vorrang. Ein abgeschwächter Schub bleibt ein Schub, ein vollständig verhinderter unterbricht nichts. Der Schaden wird unabhängig davon behandelt. Beim Verlassen der Platte endet ihr Schutz für die betreffende Person.

02cL tauscht 12 Schaden und 3 Verdrängung gegen 8 und 5. Der Preis beträgt 4 LP mögliche Schadenswirkung für 2 zusätzliche Studs. Ein schmaler Steg kann diese Relation dominieren. Deshalb im Duell keine sofortige Niederlage durch Übertritt über eine Kante. Im PvE eine begehbare Rückkehr vorsehen. Zwei unmittelbar nacheinander eingesetzte Schulterkanten verursachen offen zusammen 24 Schaden. Innerhalb des Schubschutzes bewegt nur die erste das Ziel. Bei mehreren Gegnern die Chance auf einen eigenen Schritt zwischen zwei Stößen protokollieren.

### Azriel · Mobilität ohne unangreifbaren Rückweg

A bringt die Figur aus bis zu 8 Studs Entfernung zurück, 03a aus 12. Das sind 50 % mehr mögliche Strecke für dieselben 15 Ausdauer. Zum Vergleich kosten zwei normale Ausweichschritte über insgesamt 12 Studs 40. Die Marke bezahlt den Unterschied durch Vorfestlegung und sichtbare Gefahr am Ziel. Die Rückkehr selbst schützt vor keinem Treffer und bindet anschließend für 0,4 s. Ein bereits ausgelöster Hieb bleibt gefährlich. Die normale Kombination aus eigener Marke, seitlichem B-Schritt und Rückkehr kostet 40, der Hieb verursacht höchstens 10 je Ziel. Die zweite A-Eingabe löst keine weitere Zahlung aus.

Bei der Rückkehr freie Landung, Reichweite, Sicht und zulässige Wege erneut beurteilen. Ein belegtes Ziel erlaubt bis Fristende einen erneuten Versuch, ohne die Uhr zu verlängern. Keine Nutzung durch geschlossene Tore oder über nicht aktivierte Etappengrenzen. Bei 03b Zustimmung an Ziel und Zeitpunkt binden. Wird ein versetztes Ziel nicht erneut bestätigt, bleibt die helfende Person an Ort und Stelle. Test mit zwei Marken, einer besetzten Landung und Abbruch der Hilfe. Eine einzige Zustimmung darf höchstens einen Ortswechsel bewirken.

### Gemeinsame Gegenproben

Eine vollständige Aktivierung von A und B pro Figur kostet zusammen 3 × 40 = 120 Ausdauer über drei getrennte Leisten. Im direkten Vergleich liefern die drei B-Aktionen an einem einzelnen ungeschützten Ziel zusammen höchstens 0 + 12 + 10 = 22 Schaden. Dieselben drei Personen könnten mit je einem leichten Schlag 30 ohne Ausdauerverbrauch erreichen. Die Rollenaktionen müssen folglich eine Passage öffnen, Schutz gewähren oder Positionen verbessern. Im Test die Zahl sicherer Überquerungen, abgefangener Treffer und tatsächlich angenommener Hilfen neben der Schadenssumme festhalten. Vier gleiche Figuren gegen eine gemischte Gruppe vergleichen, insbesondere vor der Winde und beim Ausweichen am Kranplatz.

## Zielerfassung, Kamera und Mobilgeräte

Freie Kamera als Ausgangspunkt. Eine Zielhilfe bevorzugt sichtbare Bedrohungen nahe der Blickmitte. Beim Festhalten nur auf expliziten Wechsel springen. Bei dauerhaft verlorener Sicht Ziel lösen und Richtung erhalten. Keine automatische Schusskorrektur nach Freigabe. Verbündetenhilfe verwendet ein eigenes Symbol. Bodenziele vor Bestätigung in Reichweite und auf freiem Raum zeigen.

Auf Touch bleibt Bewegung mit einem Daumen möglich, während der andere durch Ziehen ausrichtet und durch Loslassen auslöst. Abbruchzone und getrennte Bestätigung als Alternative. Keine Pflicht zu drei gleichzeitigen Kontakten. Kamera folgt einer Entfaltung nie zwangsweise. Reduzierte Bewegung verzichtet auf Schütteln und Zoom. Hinter Kulissen verdeckte Konturen als lokale Orientierung wiederherstellen, ohne verdeckte Gegner preiszugeben. Bei neutraler Linse Eingabe, Stand und Richtung weiterhin sichtbar lassen. Prüfgrundlage sind D14–D20 in [[DevForum Stichprobe]] und [[Technical Feasibility Report]].
