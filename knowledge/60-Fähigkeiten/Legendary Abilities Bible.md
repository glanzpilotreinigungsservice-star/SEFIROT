---
phase: 1
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, fiktion, realmentfaltung]
---
# Legendary Abilities Bible

[[Fähigkeitenbäume]] · [[Character Concept Bible]] · [[Technical Feasibility Report]] · [[Spielmechaniken]]

## Was eine Realmentfaltung verändert

Die Umgebung bleibt erkennbar. Für wenige Sekunden gilt eine zusätzliche, für beide Teams sichtbare Regel. Wer sie auslöst, wählt Ort und Zeitpunkt. Die Gegenseite darf denselben Vorteil nutzen oder ihn verbrauchen. Keine garantierten Treffer, keine gesperrten Fluchtwege. Die zwölf Entfaltungen sind selbst die legendären Fähigkeiten. Die 36 Spezialisierungen ändern vorbereitende Aktionen.

**Herleitung.** Aus [[Competitive Analysis Report]] G03–G05 übernehmen wir die Frage, wie ein Zustandswechsel eine Antwort zulässt. Aus [[Social Media Intelligence Report]] C21–C24 folgt der Prüfbedarf für verständliche Rückmeldung. D08–D13 in [[DevForum Stichprobe]] sprechen gegen reine Partikelwarnungen. Folgende Regeln sind neue Hypothesen.

## Ablauf und Kosten

- Start mit leerer Leiste. Eine gelungene Abwehr, das Erreichen eines umkämpften Wegpunkts oder eine bestätigte Partnerhilfe gibt je 25 von 100 Punkten. Dieselbe Kategorie erst nach fünf Sekunden erneut werten. Im Solospiel stehen die ersten beiden offen. Keine Punkte durch Kauf oder Treffer an Wehrlosen.
- Auf begehbarem, offenem Boden auslösen. Server reserviert 100 Punkte. Mindestens zwei freie Ausgänge voraussetzen. Bei ungültigem Ziel alles zurückgeben. Eine bewusste Unterbrechung durch gegnerischen Schub in der Vorwarnung kostet 25 Punkte, die übrigen 75 kommen zurück. Ohne Aktivierung keine Sperrzeit.
- Vorwarnung 1,5 s, Radius 18 Studs, aktiv 8 s, anschließend 20 s Sperre ohne Aufladung. Bei Beginn der Wirkung alle 100 Punkte abbuchen. Ein Austritt ist jederzeit möglich. Verlassen löscht zonengebundene Ladungen, erneutes Betreten erneuert keine verbrauchten Plätze.
- **Kollision.** Zwei Kreise erzeugen im Schnitt eine neutrale Linse, in der beide Zusatzregeln ruhen. Zeit läuft weiter. Bei vollständig deckungsgleichen Kreisen bleiben beide wirkungslos, Kosten gelten symmetrisch. Ein dritter überlappender Antrag wird ohne Kosten zurückgewiesen. Bei drei zeitgleichen konkurrierenden Anträgen am selben Ort alle drei zurückweisen. Räumlich getrennte Entfaltungen bleiben möglich.

```mermaid
stateDiagram-v2
    Sammeln --> Bereit : 100 Punkte
    Bereit --> Vorwarnung : Ort bestätigt
    Vorwarnung --> Sammeln : unterbrochen
    Vorwarnung --> Aktiv : Zahlung
    Aktiv --> Sperre : Ende
    Sperre --> Sammeln : 20 s
```

## Inszenierung und Gegenprobe

[[Lesbarkeit und Gegenentscheidung]] dokumentiert die zeitliche Trennung von Hinweis und Wirkung sowie zusätzliche hörbare oder fühlbare Signale. Für R04 bleiben die drei Scheiben unverbunden. Nur die aktive Achse erscheint als einzelne Linie.

Die erste Bewegung beginnt an den Händen und setzt sich entlang der Bodenlinie fort. Ein kurzer Klangwechsel markiert den Einsatz. Die Kamera bleibt steuerbar. Am Ende ziehen sich die Linien ein. Im ruhigen Modus wechseln nur Konturen und Text. Eine schraffierte Linse trägt den Hinweis „Neutral“. Ausgänge bleiben sichtbar. Niemals Text oder Form nur durch Farbe oder Ton ersetzen.

## R01 Fenster der Dämmerung

[[Eliyahu]] · Zwei Lamellen öffnen sich am Boden. Ein schwenkender Streifen fängt das erste Geschoss je Durchlauf ab. Jede Seite kann in seinem Schatten vorrücken.

**Gegenzug** · Durch eine Kerbe schießen oder auf Nahkampf wechseln. **Minimale Anzeige** · Kante und doppelter Richtungspfeil. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R02 Hof der Lasten

[[Emet]] · Kacheln senken sich in drei Stufen. Stillstand härtet eine Kachel gegen Schub. Nach einem abgefangenen Stoß zerbricht die Härtung und die Kachel bleibt neutral.

**Gegenzug** · Mit leichtem Stoß verbrauchen, dann Position wechseln. **Minimale Anzeige** · Drei Kerben je Kachel. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R03 Gang der zweiten Wege

[[Azriel]] · Zwei Rahmen klappen auf. Wer durch einen Rahmen tritt, darf einmal zum zweiten wechseln. Ein besetztes Ziel verweigert den Wechsel ohne Verbrauch.

**Gegenzug** · Ausgang zustellen oder dem Reisenden über den Rand folgen. **Minimale Anzeige** · Gepaarte Rechtecke mit Belegungsstrich. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R04 Offene Konstellation

[[Liora]] · Drei nummerierte Scheiben steigen auf. Wer zwei aufeinanderfolgende Scheiben berührt, richtet den nächsten eigenen Distanzschuss entlang ihrer Achse aus und verlängert ihn. Nur eine Ladung je Person.

**Gegenzug** · Achse quer verlassen, den Schuss durch einen Richtungswechsel provozieren. **Minimale Anzeige** · Nummern und gestrichelte Gerade. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R05 Umkehrhafen

[[Nahar]] · Wellenkämme laufen rückwärts. Zwei Rinnen verlängern Schritte entlang der Pfeile. Nach halber Zeit dreht sich die Richtung nach Vorwarnung um. Niemand wird automatisch bewegt.

**Gegenzug** · Über trockene Mittelzone abkürzen. **Minimale Anzeige** · Richtungskerben und Restuhr. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R06 Brücke im Takt

[[Tirza]] · Ein Steg zeichnet drei Querfugen. Bei jedem sichtbaren Schlag wird eine andere Fuge zur Absprunglinie. Überqueren im Takt ermöglicht einen zusätzlichen kurzen Seitenschritt.

**Gegenzug** · Schlag abwarten und Landekorridor decken. **Minimale Anzeige** · Fortschrittsbalken pro Fuge. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R07 Hang ohne Gipfel

[[Oren]] · Höhenlinien ziehen sich zusammen. Wer drei Linien am Stück quert, lädt einen Schub. Eine Richtungsumkehr vor der dritten Linie setzt den Zähler zurück.

**Gegenzug** · Quer zu den Linien locken. **Minimale Anzeige** · Drei Stufen am Fuß. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R08 Versetzte Kreise

[[Mira]] · Zwei Ringe drehen gegeneinander. Auf markierten Bögen wird der nächste Ausweichschritt tangential geführt, sofern man die Kontextaktion wählt.

**Gegenzug** · Bis zum Speichenübergang warten. **Minimale Anzeige** · Pfeilbogen mit Landepunkt. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R09 Garten der Seitenwinde

[[Keren]] · Fächer öffnen sich zur Seite. Fernangriffe mit Flugbahn knicken beim ersten Durchflug einer Fahne einmal zur angezeigten Seite ab.

**Gegenzug** · Zwischen Fahnen feuern oder Bodenangriffe nutzen. **Minimale Anzeige** · Geknickte Vorschau. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R10 Saal der Varianten

[[Aviv]] · Zwei verschieden schraffierte Flächen erscheinen. Die erste Aktionsart auf einem Feld wird vermerkt. Eine andere Art auf demselben Feld gewährt einmal einen freien Rückschritt. Beide Seiten können ihn beanspruchen.

**Gegenzug** · Auf freie Fläche wechseln oder den Wechsel selbst auslösen. **Minimale Anzeige** · Symbolpaar für Schritt, Schutz oder Angriff. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R11 Bucht der losen Seile

[[Dalia]] · Drei Poller heben sich als Umrisse ab. Eine gespannte Strecke bremst den ersten Sprint beider Teams auf normales Gehen. Anschließend hängt sie durch.

**Gegenzug** · Im Gehen kreuzen oder die Strecke bewusst auslösen. **Minimale Anzeige** · Gerade und gebogene Seillinie. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.

## R12 Webstuhl des Morgens

[[Sivan]] · Streifen und Punkte tauschen Plätze. Ein erfolgreicher Block auf Punkten speichert einen Schutzfaden. Auf Streifen kann er einmal den nächsten Schub neutralisieren. Beim Verlassen verfällt er.

**Gegenzug** · Zwischen den Mustern angreifen. **Minimale Anzeige** · Gewebesymbol und Ladeknoten. Bei zwei Zonen prüfen, dass in der neutralen Linse kein neuer Vorteil entsteht.
