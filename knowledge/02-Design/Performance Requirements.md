---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, technik, leistung]
---
# Performance Requirements

[[Master Game Design Document]] · [[Technical Feasibility Report]]

## Geltungsbereich

Alle Zahlen sind **unvalidierte Projektziele**. Es liegen keine Messdaten vor. Der Prüfstand ist die Glasreede mit vier Spielenden, höchstens acht aktiven Gegnern einschließlich Kippkran und zwei sich schneidenden Entfaltungen. Zusätzlich vier räumlich getrennte Entfaltungen sowie einen Sololauf prüfen. Die frühere 4-gegen-4-Idee aus Phase 1 ist kein Abnahmeszenario des Slice.

### Referenzgeräte

- **Einstieg.** Physisches unterstütztes Android-Gerät mit etwa 4 GB Arbeitsspeicher, niedrige Grafikstufe, Touch. Ergänzend das schwächste verfügbare unterstützte iOS-Gerät separat ausweisen.
- **Standard.** Mobilgerät mit etwa 6 GB Arbeitsspeicher und mittlerer Grafikstufe. Tastatur und Controller zusätzlich auf einem Notebook mit integrierter Grafik prüfen.
- **Desktop.** PC mit dedizierter Grafik, 1080p und hoher Grafikstufe. Dient als Vergleich für die aufwendigere Darstellung.

Vor dem Test Modell, Betriebssystem, Speicher, Auflösung, Clientversion, Stromsparmodus, Bildratenlimit und Grafikstufe festhalten. Die Speichergröße allein definiert kein Leistungsniveau. Ohne benannte physische Geräte bleibt die Abnahme offen.

## Messbare Ziele

| Kennzahl | Vorläufiges Ziel | Prüfung |
|---|---|---|
| Bildzeit Einstieg | p95 höchstens 33,3 ms, p99 höchstens 50 ms, Ziel 30 FPS | Aktiver Kampf, auch nach Erwärmung |
| Bildzeit Desktop und Standard | p95 höchstens 16,7 ms bei 60-Hz-Ausgabe, p99 höchstens 33,3 ms | Standard bei Überlast zurück auf stabile 30 FPS, Abweichung dokumentieren |
| Server | p95 höchstens 6 ms eigene Simulationsarbeit je Frame | Kampf, Gegner und Raumprüfung getrennt erfassen |
| Clientspeicher Einstieg | Gesamtwert im Client höchstens 900 MiB, Anstieg gegenüber leerer Referenz höchstens 250 MiB | Gleiches Gerät und gleiche Clientversion. Spitzen separat protokollieren |
| Speicher nach Wiederholungen | Höchstens 20 MiB Zunahme zwischen stabilen Ruhefenstern nach Durchlauf 5 und 30 | Nach jedem Durchlauf 30 Sekunden Ruhe, zusätzlich verbleibende Verbindungen und Effekte zählen |
| Ladezeit | p95 höchstens 15 s kalt und 8 s warm bei 20 Mbit/s und 100 ms RTT | Vom Beitrittsversuch bis zur ersten sicheren Eingabe. Plattformwartezeiten separat ausweisen |
| Lokale Rückmeldung | p95 höchstens 100 ms | Eingabe bis erster sichtbarer Vorschau |
| Serverbestätigung | p95 höchstens gemessene RTT plus 100 ms | Eingabe bis bestätigte Rückmeldung auf derselben Clientuhr |
| Sichtbare Entfaltungswarnung | Mindestens 0,8 s vor Wirkung bei 250 ms RTT, 2 % Verlust und zusätzlichem Jitter | Kürzeste tatsächlich erkennbare Warnung je Client. Keine Mittelwertfreigabe |
| Aktive Figuren | 1–4 Personen, maximal 8 aktive Gegner | Auch beim Bosswechsel und bei verzögertem Aufräumen zählen |

### VFX-Budget je sichtbarer Szene

| Grenze | Einstieg | Standard | Desktop |
|---|---:|---:|---:|
| Gleichzeitig lebende dekorative Partikel | 120 | 300 | 600 |
| Neue dekorative Partikel pro Sekunde, inklusive Schüben | 100 | 240 | 480 |
| Aktive dekorative Emitter | 8 | 16 | 24 |
| Zusätzliche dynamische Effektlichter | 0 | 1 | 2 |

Die Grenzen gelten zusammen für alle Figuren und Gegner aus Sicht eines Clients. Emissionsrate, Lebensdauer und Einzelschübe gemeinsam budgetieren. Auch wenige große transparente Flächen können teuer sein. Bei ausgeschalteten Partikeln müssen Richtung, Gefahr, Zeit und Ausgang durch Kontur, Muster und Text erkennbar bleiben. Niedrige Grafikstufe und reduzierte Bewegung separat regelbar halten.

## Reihenfolge bei Überlast

1. **Grafik.** Verdeckte oder entfernte Dekoration überspringen, Licht und Nachbilder entfernen, Partikel kürzer zeigen. Vollbildtransparenz vermeiden. Trefferkonturen unverändert lassen.
2. **Animation.** Wiederverwendbare Clips und kurze Übergänge vorsehen. Keine neue Animationsspur je Bild. Beim Abbruch Markerbindungen und aktive Effekte lösen. Gültige Warnzeiten bleiben auf dem Server verankert.
3. **CPU.** Gegnerentscheidungen zeitlich versetzen. Unveränderte Wegberechnungen vermeiden. Vor detaillierter Raumprüfung grob auf Entfernung eingrenzen. Eine reduzierte KI-Abfragerate darf keine laufende Trefferphase verschieben.
4. **Netz und Speicher.** Zustandsänderungen bündeln, wiederholbare Dekoration lokal erzeugen und nur benötigte Inhalte vorladen. Bei Streaming die begehbare Kernarena und Warnzeichen vor Eingabefreigabe prüfen. Temporäre Objekte begrenzen und nach jeder Partie vollständig zurücksetzen.

## Messablauf und Freigabe

Pro Gerät drei zehnminütige Kampfläufe nach Aufwärmen. Bildzeiten als Verteilung je Lauf auswerten, den schlechtesten Lauf separat zeigen. Für Ladezeiten je Zustand mindestens 20 Versuche und für Eingaben je Netzprofil mindestens 100 Aktionen. Ein einzelner Lauf mit fehlender Warnung, Absturz oder unbedienbarer Steuerung sperrt die Freigabe. Bei verfehltem Leistungsziel den Engpass durch einen Vergleichslauf mit genau einer Änderung eingrenzen. Danach die vollständige Matrix aus [[Testing Strategy]] wiederholen.

## Belege

Roblox Creator Hub, Stand und Abruf 18.12.2026. [Improve performance](https://create.roblox.com/docs/performance-optimization/improve) und [MicroProfiler](https://create.roblox.com/docs/studio/microprofiler) beschreiben Engpassanalyse und Messwerkzeuge. [Particle emitters](https://create.roblox.com/docs/effects/particle-emitters) und [Instance streaming](https://create.roblox.com/docs/workspace/streaming) erklären Effektdauer und dynamisch verfügbare Inhalte. Die Dokumentation gibt keine Garantie für die hier gewählten Budgets.
