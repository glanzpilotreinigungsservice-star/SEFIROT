---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, phase2]
---
# Multiplayer Design Document

[[Master Game Design Document]] · [[Combat Design Document]] · [[Realm System Design Document]] · [[Technical Design Document]] · [[Security Architecture]]

## Sitzungsvertrag

Der Slice verwendet einen geschlossenen Testserver pro Gruppe. Eine Person kann sofort allein üben. Zwei bis vier Testende treten vor der Abfahrt derselben zugewiesenen Sitzung bei. Die Testleitung organisiert die Zuordnung außerhalb des Spiels. Keine öffentliche Warteschlange, kein Zwang zu Sprachchat, keine Teleports. Die spätere Einladung aus einem öffentlichen Hafen bleibt ein eigener Produktionsauftrag. Dort müssten alle Mitglieder vor Abreise denselben Modus bestätigen. Sensible Profildaten gehören in serverseitig kontrollierte Speicherung, niemals in frei lesbare Transportdaten. Siehe [Roblox, Teleport between places](https://create.roblox.com/docs/projects/teleport), Dokumentation abgerufen am 18.12.2026.

| Phase | Serverentscheidung | Was andere sehen |
| --- | --- | --- |
| Sammeln | Pro Person Profil lesen oder getrennte Übung anbieten. Bis vier bestätigte Profile zulassen. Mehrfachwahl erlaubt. | Rufzeichen 1–4, Figur, bereit oder noch in Auswahl. Keine Kontostände |
| Fährhof | Übungen individuell bestätigen. Beim Verlassen des Lagers Zweige und Gruppe für den Einsatz fixieren. | Für jedes Mitglied sichtbar, wer die Übung beendet hat |
| Unterwegs | Neue Personen erst in der nächsten Partie. Vor jedem Gefecht Zahl aktiver Mitglieder festhalten. | Laufende Gefahren, Teamleisten und Handlungsbedarf |
| Werkzeugplatz | Wahl und abgeschlossene Handlung als Sitzungskontrollpunkt speichern. | Auswahl, Gegenstand und verbleibende Schritte |
| Kranplatz | Bei gemeinsamem Ausfall letzten sicheren Stand laden. Gruppe erneut zählen. | Keine zweite Lernpunktgutschrift |
| Heimkehr | Abschluss pro berechtigter Person bestätigen, auch wenn ein anderes Profil noch speichert. | Persönlicher Speicherstatus, Ergebnis der Fahrt |

**Bereitschaft.** Alle Anwesenden bestätigen aktiv. Eine Person kann ihre Wahl bis zum Start zurücknehmen. Wer mehr Zeit braucht, darf im Hof bleiben und eine getrennte Übung fortsetzen. Der Rest kann nach erneuter Bestätigung ohne diese Person starten. Übende erhalten keine fremden Abschlüsse und beeinflussen keine Gefahr. Bei zu hoher Last bleibt die Übung rein erklärend. Keine automatische Entfernung wegen Lesetempo.

**Entscheidung an der Winde.** Ein Votum je aktivem Mitglied. Der Server zeigt beide Folgen an. Bei allen abgegebenen Stimmen zählt die Mehrheit. Bei Gleichstand den Behelfssteg als Betrachtungsweg öffnen, erneut wählen, bei erneutem Gleichstand die zuvor angekündigte Option Messen nehmen. Enthaltung ist möglich, zählt für Abschluss der Abstimmung, aber nicht für eine Seite. Ohne abgegebene Stimme kann die Gruppe nach sichtbarer Erinnerung mit den Anwesenden neu abstimmen. Wenn auch nach der Erinnerung keine Stimme vorliegt, gilt Messen. Inaktive Personen können sich danach der gültigen Route anschließen. Eine bestätigte Wahl bleibt auch nach einer Trennung gültig. Kein globaler Weltzustand.

## Verbindungsverlust und Fairness

- Bei Verlust Eingaben und eigene laufende Zonen beenden. Im selben noch laufenden Server darf ausschließlich dasselbe Konto seinen Platz wieder aufnehmen. Dafür bleibt die ursprüngliche Besetzung bis zum Ende reserviert. Keine Wiederbelebung durch Abmelden. Während des Gefechts Rückkehr als Zuschauer bis zum nächsten gesicherten Stand, mit klarer Anzeige der Wartebedingung. Die übrigen können gemeinsam sofort den Abschnitt neu beginnen. Solo endet mit leerem Server die flüchtige Partie.
- Bei Rückkehr am Stand zuerst vollständige Revision laden. Zielhilfe und Aktionen erst nach gültigem Zustand. Bereits bestätigte Lernpunkte, Einstellungen und Abschlüsse stammen aus dem Profil. Die lokale Wahl an der Winde überlebt keinen Serververlust. Bei Abbruch vor dem Boss ist ein neuer Durchlauf erforderlich. Diese Einschränkung im Austrittsdialog ausweisen.
- Berechtigt zum Erstabschluss ist, wer am letzten Bossversuch vom Start bis zur Sicherung in der aktiven Crew war, auch bei Niederlage der eigenen Figur. Bei Trennung nach der Sicherung laufende Profilbestätigung fortführen. Nach Wiedereintritt bestätigte Kapitel prüfen. Bei unbestätigter Speicherung keinen Erfolg behaupten.
- Verbündete blockieren weder Engstellen noch Treffer. Wegmarken, Leihschritte und Portale berücksichtigen freie Zielorte. Freiwillige Hilfen verlangen ein eigenes Bestätigungssignal. Keine fremden Eingaben oder Versetzung durch einen Gruppenleiter. Drei feste Signale genügen im Slice, „hier“, „Hilfe“ und „bereit“. Wiederholungen pro Absender zusammenfassen und lokal stummschaltbar machen.

## Gleichzeitigkeit

Der Client meldet Absicht mit sessionId, sequence, actionId und gegebenenfalls aim. Der Server nimmt nur passende Sitzungen und neue Sequenzen an. Er bildet einen gemeinsamen Zustand vor den Treffern, prüft alle Aktionen, löst zuerst zeitlich gültige Abwehr und dann gemeinsame Treffer auf. Danach fallen verbrauchte Schilde und unterbrochene Vorbereitungen weg. Keine Doppelvergabe bei gleichzeitigem Kontakt mit einem einmaligen Vorteil. Bei exakt gleicher Distanz und Zeit von zwei konkurrierenden Personen verfällt der gemeinsame Vorteil neutral mit sichtbarem Hinweis. Für Zonen gilt die gesonderte Kollisionsregel in [[Realm System Design Document]].

**Vollspiel.** PvE-Besetzung und freiwilliges 1v1 oder 2v2 bleiben getrennt. Verletzte Einladungsbedingungen, ungleiche Teamgrößen oder eine fehlende Zustimmung verhindern den Start. Keine Macht aus Fortschritt oder bezahlten Inhalten. Kein Rangsystem für den ersten Test.

**Abnahme.** Einen Durchlauf je Besetzung 1, 2, 3 und 4, ein 2:2-Votum, eine Trennung vor und eine nach der Sicherung, eine doppelte Abschlussnachricht und zwei gleichzeitig versuchte Portaldurchgänge dokumentieren. Alle aktiven Clients sehen dieselbe Wahl und denselben Bosszustand. Maximal eine Gutschrift je Konto und Kapitel.
