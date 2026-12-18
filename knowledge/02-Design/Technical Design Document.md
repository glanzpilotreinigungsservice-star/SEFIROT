---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, technik, architektur]
---
# Technical Design Document

[[Master Game Design Document]] · [[Technical Feasibility Report]]

## Entscheidung und Umfang

Die Glasreede läuft als abgeschlossene PvE-Partie für eine bis vier Personen auf einem eigenen Gruppenserver. Alle Beteiligten teilen eine Arena. Der Kippkran zählt zu den höchstens acht aktiven Gegnern. Die drei wählbaren Figuren Eliyahu, Emet und Azriel verwenden dieselben Grundregeln für Lebenspunkte, Ausdauer und Resonanz. Die zweiteilige Eingabe A/B verweist pro Figur auf andere Aktionen. Es gibt keine Kauf-, Handels- oder PvP-Schnittstelle im Slice. Spätere freiwillige Duelle und Zweierteams erhalten separate Regelprofile und eigene Sitzungen.

Die Architektur bleibt ein Entwurf. Die ersten Risikoprüfungen betreffen Eingabeverzögerung, sichtbare Warnungen, sicheres Wiederverbinden und Datenverlust. Keine Installation oder Studio-Synchronisation ist erfolgt.

## Aufteilung nach Roblox-Dienst

Für die spätere Implementierung ist typisiertes Luau vorgesehen. Ein Einstiegsskript je Seite baut Abhängigkeiten auf. ModuleScripts exportieren überschaubare Verträge. Beim Laden startet kein Modul eigenständig Schleifen oder Netzwerkverbindungen. Jede Partie besitzt ihre eigenen Instanzen der veränderlichen Zustände.

| Ziel | Geplanter Rojo-Pfad | Aufgabe und Grenze |
|---|---|---|
| ServerScriptService | src/server | Start, Sitzungen, Kampfsimulation, Gegnersteuerung, Fortschritt, Speichern, Fehlerprotokoll. Autoritative Werte bleiben hier |
| ServerStorage | src/private | Serverseitige Vorlagen und Begegnungsdefinitionen. Beim Einsetzen sichtbarer Modelle interne Metadaten entfernen |
| ReplicatedStorage | src/shared | Öffentliche Datentypen, Anzeigeparameter, reine Geometrie, Versionskennung und Kommunikationsobjekte. Alles darin ist einsehbar |
| StarterPlayer → StarterPlayerScripts | src/client | Eingabekontexte, Kamera, Darstellung, Abgleich und lokale Qualitätsstufe. Figurenwechsel trennt alte Eingabebindungen |
| StarterGui | src/ui | HUD-Vorlagen, Zielhilfe, Status und Fehlermeldungen. Bei Neuaufbau aus bestätigtem Stand befüllen |
| Workspace | Studio-Welt und zeitweise Laufzeitobjekte | Begehbare Flächen, Gegner und Markierungen. Eine fehlende Darstellung auf einem Client ändert keine Spielregel |

### Modulgrenzen

| Verantwortliches Modul | Eingabe | Ergebnis und Fehlerverhalten |
|---|---|---|
| Sitzung | Geprüfte Gruppenliste, Profilstatus, Bereitschaft | Sitzungskennung, Teilnehmer und Phase. Bei unbekannter Gruppe kein Zugang |
| Eingangsprüfung | Netzwerkaktion und vom Dienst festgestellter Absender | Normalisierter Wunsch oder Ablehnungsgrund gemäß [[Security Architecture]] |
| Kampf | Wünsche, Gegnerabsichten und bisheriger Zustand | Geprüfte Übergänge, Treffer, Ausdauer und Unterbrechungen. Jede Aktion hat genau eine Abrechnung |
| Raumregeln | Bestätigte Positionen, begehbare Flächen und Aktivierungswünsche | Belegung, Sperren, neutrale Schnittfläche und Endzeit. Dieselbe Regel für Spieler und Gegner |
| Begegnung | Partiefortschritt und aktive Gegner | Startsignale und begrenzte Wellen. Kein neunter Gegner bei verzögertem Entfernen eines Vorgängers |
| Fortschritt | Serverseitig bestätigter Abschluss | Eindeutiger Kapitelbeleg und berechnetes Budget. Doppelte Belege bleiben folgenlos |
| Profilablage | Validierter Profilstand und erwartete Schreibgeneration | Bestätigung oder wartender Speicherauftrag. Keine Abhängigkeit von Animation oder Bildrate |
| Übertragung | Bestätigte Änderungen und aktuelle Revision | Pro Teilnehmer gefilterter Zustand. Bei Lücken vollständiger Wiederabgleich |

```mermaid
flowchart LR
  I[Eingabe] --> V[Serverprüfung]
  V --> K[Kampf und Raumregeln]
  G[Gegnerabsicht] --> K
  K --> R[Revidierter Stand]
  R --> H[HUD und Effekte]
  K --> B[Bestätigter Abschluss]
  B --> P[Profil je Konto]
  P --> Q[Speicherbestätigung]
  Q --> H
```

Der Server sammelt Wünsche pro Simulationsschritt, prüft sie gegen denselben Ausgangsstand und bildet bei gleichzeitigen Entfaltungen erst die gesamte Überschneidungsgruppe. Danach folgen Kosten, Schaden, Endbedingungen und ein gemeinsamer Zustandswechsel. Eine langsame Datenbankabfrage darf diesen Schritt nicht anhalten. Parallelzugriffe auf dieselbe Figur werden über einen einzigen zuständigen Schreiber geordnet.

## Nachrichten und Darstellung

| Richtung | Kanal | Inhalt und Annahmekriterium |
|---|---|---|
| Client → Server | RemoteEvent für Aktionen | Sitzung, fortlaufende Nummer, bekannte Aktion, ggf. Zielrichtung. Der Server kennt die Figur aus der Sitzung |
| Server → Client | RemoteEvent für Quittungen | Nummer, Annahme oder knapper Fehlercode sowie aktuelle Revision. Bei Ablehnung lokale Vorschau auflösen |
| Server → Teilnehmer | RemoteEvent für Änderungen | Revision, Serverzeit, sichtbare Änderungen, Beginn und Ende relevanter Phasen. Ältere Revisionen ignorieren |
| Client ↔ Server | Paar aus RemoteEvents für Wiederabgleich | Letzte Revision und Anforderung, danach vollständiger bestätigter Stand. Bis dahin Eingabe sperren |
| Server → Client | Optional UnreliableRemoteEvent | Nur entbehrlicher Schmuck. Fehlende Meldung darf keinen Warnhinweis entfernen |

RemoteFunctions sind für die laufende Partie entbehrlich. Ein späterer lesender Katalogaufruf könnte eine kleine synchrone Clientanfrage rechtfertigen, sofern sein Ausfall jede Spielaktion unberührt lässt. Kein Serverablauf wartet auf die Rückgabe eines Clients.

Eingabekontexte trennen Menü, Zielwahl und Kampf. Touch, Tastatur und Controller lösen dieselben logischen Aktionen aus. Vorschau und erste Haltung dürfen lokal sofort einsetzen. Die bestätigte Startzeit steuert Trefferwarnung und Animationsphase. Verspätete Wiedergabe springt zur aktuellen Phase. Ein Animationsmarker kann ein Geräusch auslösen. Schaden entsteht ausschließlich aus der Simulation. Fehlt der Clip, bleiben Bodenzeichen und Richtung lesbar. Die optionale Roblox-Funktion Server Authority mit Vorhersage und erneuter Simulation braucht vor der Wahl einen separaten Verträglichkeitstest. Einen simulierten Schritt erneut auszuführen darf weder Belohnungen noch Geräusche vervielfachen.

## Datenmodell und Lebensdauer

| Datensatz | Wesentliche Felder | Invariante |
|---|---|---|
| Profil, dauerhaft | Schemaversion, Revision, Schreibgeneration, gutgeschriebene und abgeschlossene Kapitel-IDs, Knotenwahl pro Figur, Einstellungen | Ein Kapitel zählt einmal. Drei Lernpunkte pro gutgeschriebenem Kapitel stehen jeder Figur separat zur Verfügung. Slice maximal drei je Figur |
| Profilzugriff, zeitlich begrenzt | Serverkennung, Generation, Ablaufzeit | Nur aktueller Inhaber darf Fortschritt verändern. Nach Übernahme bleibt die alte Generation gesperrt |
| Partie, flüchtig | Sitzungskennung, Regelversion, Gruppe, Phase, aktive Gegner, nächste Revision | Maximal vier Personen, höchstens acht aktive Gegner inklusive Boss |
| Figur, flüchtig | Figur-ID, Lebenspunkte, Ausdauer, Resonanz, Reservierung, Sperrzeiten, letzte Aktionsnummer | Je Leiste 0 bis 100. Reservierte Resonanz ist nicht ausgebbar. Leerer Start der Resonanz |
| Entfaltung, flüchtig | Kennung, Besitzer, Mittelpunkt, Radius, Phase, Zeitfenster, verbrauchte Plätze | Kein doppelter Verbrauch oder dauerhafter Bonus. Schnittregel nach [[Realm System Design Document]] |

Das Profil führt schemaVersion, revision, leaseGeneration, creditedChapterIds, completedChapterIds, buildsByCharacter und settings. Nach dem Tutorial erhält Kapitel 1 einen Vorschuss in creditedChapterIds. Beim Abschluss wird zusätzlich completedChapterIds ergänzt. Jede Kapitel-ID kann im jeweiligen Bestand nur einmal vorkommen. Für das Budget zählt ausschließlich creditedChapterIds.

### Fortschritt, Alternativen und Probe

| Übergang | Dauerhafte Änderung pro Person | Regel bei Wiederholung |
|---|---|---|
| Tutorial bestanden | Kapitel 1 gutschreiben, drei Punkte pro Figur | Vorschuss bleibt einmalig |
| Kippkran erstmals abgeschlossen | Kapitel 1 bestätigen und gemeinsam mit dem Abschluss das Archivblatt „Die zweite Pegelspur“ in archiveEntryIds sowie das kosmetische Fährzeichen „Kranarm“ in ferryBadgeIds eintragen | Derselbe Schlüssel je Gegenstand, keine zweite Gutschrift. Die gewählte Fracht ändert diese beiden Ansprüche nicht |
| Vollspiel, Kapitel 2 und 3 | Je drei zusätzliche Punkte pro Figur, also sechs und schließlich neun insgesamt | Nur die Lernstufen 1 bis 3 erhöhen das Budget. In creditedChapterIds steht 2 für Tonterrassen oder Rückstromdelta, 3 für Doppelpass oder Saitenhang. In completedChapterIds stehen dagegen die jeweiligen acht Erzählkapitel. Die Alternativroute erzeugt keine zusätzliche Lernstufe. Später freigeschaltete Figuren erhalten den erreichten Stand |

Pro Figur enthält buildsByCharacter eine Liste gespeicherter Alternativen mit jeweils branchId und nodeIds sowie höchstens eine activeBranchId. Die Summe aller gespeicherten Kosten darf das Budget der Figur nicht überschreiten. Schon mit drei Punkten sind drei einzelne Wurzeln oder eine Wurzel mit einem Ende möglich. Bei neun Punkten sind drei vollständige Alternativen speicherbar. Aktiv bleiben maximal drei investierte Punkte. Ohne aktiven Zweig gilt die Grundform. Ein Wechsel zu Emet lässt Eliyahus Auswahl unberührt.

Die Wurzel kostet einen Punkt, höchstens eines von zwei Enden weitere zwei. Beim Wechsel des Endes erst das alte Ende im vorgeschlagenen Zustand ersetzen, dann die Gesamtkosten prüfen. Das Entfernen der Wurzel entfernt auch ihr Ende. Erst die vollständig gültige Auswahl im Lager übernehmen. Ab Kampfbeginn bleibt sie fest. Siehe [[Skill Tree Design Document]] und [[Economy Design Document]].

Im Übungshof arbeitet der Server mit einer flüchtigen Kopie der Auswahl. Alle vorgesehenen Knoten lassen sich kostenlos erproben. Diese Kopie kann weder Punkte noch Archivblatt oder Fährzeichen erzeugen. Eine bestätigte Vorführung der Zweiggrenze darf separat als gezeigter Hinweis gespeichert werden. Bei Rückkehr oder Verbindungsverlust die Kopie verwerfen und den letzten bestätigten Stand laden.

### Trennung und Wiederbeitritt

- Vor Annahme eines Antrags entsteht keine Belastung. Bei technischer Trennung im Vorlauf ohne wirksame Unterbrechung wird die offene Reservierung freigegeben. Ein bereits bestätigter Schub behält seine Kosten.
- Bei aktiver Entfaltung beendet der Ausfall des Besitzers die Zone sofort. Keine Erstattung, Sperrzeit ab tatsächlichem Ende. Beim Ausfall eines Gastes nur dessen gebundene Ladungen entfernen. Eine noch gültige fremde Zone bleibt bestehen.
- Beim Wiedereintritt in dieselbe Partie die alte Verbindung entwerten. Vor der Eingabefreigabe aktive Zonen, aktuelle Sperren, bereits verbrauchte Plätze und bestätigte Figurenwerte übernehmen. Nach Ende der Partie werden keine Kampfwerte aus dem Profil rekonstruiert.
- Bei Trennung nach bestätigtem Abschluss bleibt der Speicherauftrag pro berechtigter Person bestehen. Vor erneuter Zusage Abschluss und Gegenstandskennungen gemeinsam abgleichen. Ein bereits gespeicherter Abschluss ist unabhängig von der Zustellung der Bildschirmanzeige gültig.

Der geschlossene Testserver benötigt keinen Teleport. Der Eingangsvertrag verwendet sessionId, sequence, actionId und gegebenenfalls aim. Änderungen und Antworten führen revision, serverTime, bei Zeitfenstern startsAt und endsAt sowie bei Ablehnung reason. Die Revision des Profils und die Revision der Partie laufen getrennt.

## Speichern und Wiederanlauf

1. Einen Standard-DataStore mit einem Schlüssel je numerischer User-ID und getrennten Testumgebungen vorsehen. Keine Anzeigenamen als Schlüssel. Eine leere erfolgreiche Abfrage und ein Netzwerkfehler führen in unterschiedliche Zustände. Nur der bestätigte Erstzugriff ohne vorhandenen Eintrag erzeugt ein Profil.
2. Profilzugriff über einen bedingten Aktualisierungsvorgang mit befristetem Besitz sichern. Ein zweiter Server wartet auf Freigabe oder Ablauf. Bei jeder Übernahme Generation erhöhen, bei jeder Erneuerung Inhaber und Generation vergleichen. Bei ausbleibender Erneuerung Fortschrittsänderungen vor Ablauf stoppen.
3. Alte Daten zuerst auf einer Kopie prüfen. Beispiel für eine geplante Migration von Version 1 nach 2 ist der Übergang von einer einzelnen Knotenwahl zu einer Auswahl je Figur. Nur eindeutig zuordenbare Entscheidungen übertragen. Unbekannte neuere Version oder unlesbare Daten sperren den Schreibpfad. Original behalten und Prüfung anfordern.
4. Änderungen außerhalb des Kampfzyklus sammeln. Kapitelabschluss und bewusste Auswahländerung priorisieren. Weitere Änderungen zusammenfassen. Vor einem Auftrag verfügbares Budget prüfen. Dienstfehler abfangen und zeitlich begrenzt mit wachsendem Abstand und Zufallsanteil wiederholen. Die Funktion in UpdateAsync bleibt wiederholbar, ohne Warteoperationen und ohne Nebenwirkungen.
5. Bei unklarer Bestätigung denselben Kapitelbeleg erneut abgleichen. Bereits verbuchte Kapitel liefern denselben Erfolg. Erst nach Bestätigung dauerhaft erworbene Punkte anzeigen. Der Gruppenabschluss kann für einzelne Konten noch ausstehen. Es gibt keine übergreifende atomare Buchung für vier Schlüssel.
6. Bei Austritt oder Serverende ausstehende Änderungen innerhalb der verfügbaren Zeit abschließen und den Besitz bedingt freigeben. Ein harter Ausfall vor dem ersten erfolgreichen Schreiben kann Fortschritt kosten. Für diesen Fall eine Wiederholung ohne doppelte Kapitelbelohnung anbieten. Niemals eine unerreichbare Speicherung als erfolgreich quittieren.

Vor Migrationen Sicherungs- und Rückleseprobe in isolierten Testdaten vorsehen. Plattformversionen eines Schlüssels sind kein lückenloses Änderungsjournal. Bei Rücknahme zuerst weitere Schreibvorgänge stoppen und die Kompatibilität der alten Fassung mit neuen Profilen prüfen. Ein älterer Build darf keine neuere Datenstruktur überschreiben.

## Rojo und GitHub

Die Zuordnung oben ist ein Plan für ein späteres Rojo-Projekt. In Git sollen Quellmodule und kontrollierte UI-Teilbäume liegen. Die gestaltete Studio-Welt bleibt zunächst separat versioniert. Keine Zuordnung des gesamten Workspace auf einen leeren Ordner. Umgang mit unbekannten Instanzen je Zuordnung explizit festlegen. Vor der ersten Synchronisation Weltkopie anlegen und vorgeschlagene Abweichungen prüfen. Ein lokaler Build prüft die zugeordneten Bereiche. Erst in einer isolierten Kopie darf später eine lokale Rojo-Sitzung Änderungen übertragen. Das [[Studio MCP Inventar]] dokumentiert die Werkzeuge und Prüfgrenzen. Die Sichtbarkeit von 50 Funktionen belegt keine Schreibfreigabe.

Kurze Themenbranches, Pull Request und unabhängige Prüfung für Datenmigrationen, Netzwerkverträge und Workflowänderungen. Ein geplanter GitHub-Actions-Lauf prüft Format, Typen, Modulgrenzen, Tests und Rojo-Build. Werkzeuge versionieren und Actions auf vollständige Commit-Hashes festlegen. Standardmäßig nur lesender Repositoryzugriff, keine Roblox-Schlüssel und keine Veröffentlichung. Vor Aktivierung Kosten und Kontingent prüfen. Dieselben fachlichen Prüfungen müssen lokal ausführbar sein. Details in [[Testing Strategy]] und [[Performance Requirements]].

## Technische Belege

Am 18.12.2026 gelesen. Die offiziellen Funktionsbeschreibungen belegen Plattformverhalten. Modulnamen, Schwellen und Ablaufentscheidungen sind Projektvorschläge.

- Roblox Creator Hub, Stand 18.12.2026. [Data model](https://create.roblox.com/docs/projects/data-model), [Reuse code](https://create.roblox.com/docs/scripting/module) und [Client-server runtime](https://create.roblox.com/docs/projects/client-server) erläutern Ablage, Module und Replikation.
- Roblox Creator Hub, gleicher Stand. [Remote events and callbacks](https://create.roblox.com/docs/scripting/events/remote), [Input Action System](https://create.roblox.com/docs/input/input-action-system) und [Use animations](https://create.roblox.com/docs/animation/using) stützen die Trennung von Eingabe, Mitteilung und Darstellung.
- Roblox Creator Hub, gleicher Stand. [Data stores](https://create.roblox.com/docs/cloud-services/data-stores) und [Versionierung und Cache](https://create.roblox.com/docs/cloud-services/data-stores/versioning-listing-and-caching) beschreiben den Speicherzugriff und seine Grenzen.
- Rojo-Projekt, Dokumentation v7, o. D. [Project Format](https://rojo.space/docs/v7/project-format/) und [Creating a New Game](https://rojo.space/docs/v7/getting-started/new-game/) zu Zuordnung, Build und lokaler Synchronisation.
- GitHub Docs, o. D. [Workflow syntax](https://docs.github.com/en/actions/writing-workflows/workflow-syntax-for-github-actions) und [Secure use reference](https://docs.github.com/en/actions/reference/security/secure-use) für Berechtigungen und festgelegte Aktionsversionen.
