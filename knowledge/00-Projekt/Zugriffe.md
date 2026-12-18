# Werkzeuge und Zugriffe

[[Dashboard]] · [[Roadmap]]

Momentaufnahme vom 18.12.2026 auf dem lokalen Windows-Arbeitsplatz. Bei einem Wechsel von Sitzung, Konto oder Experience erneut prüfen.

## Verifiziert

- GitHub über Git HTTPS · `git ls-remote origin HEAD` ergab denselben Stand wie das lokale main (2fd5818). Die Sandbox blockierte Netzwerk und Schreibzugriff auf .git. Der erneute Aufruf außerhalb der Sandbox gelang. Push-Rechte und GitHub-API-Schreibrechte bleiben ungeprüft.
- Roblox Studio MCP · Instanz im Edit-Modus gefunden, Skillliste und Berechtigungen abgerufen. Die Zuordnung des geöffneten Place zu SEFIROT ist offen.
- Firecrawl · Papiersuche mit neutraler Testanfrage erfolgreich. Volltextzugriff und Kontingente sind offen.
- Node.js v26.15.0 · lokal verfügbar. gh, Rojo, StyLua und Selene wurden im geprüften PATH nicht gefunden. Für die Dokumentationsprüfung genügt Node.js.

## Roblox-Rechte

Für die geöffnete Experience meldete get_permissions 152 Einträge. Beispiele aus der Abfrage folgen.

| Erlaubt | Gesperrt |
| --- | --- |
| universe.place:write | universe.place:read |
| universe-datastores.objects:read | universe.ordered-data-store.scope.entry:write |
| creator-hub:read | asset:read und asset:write |
| studio.plugin:read | studio.plugin:apis |

Keine Schreibprobe durchgeführt. Vor künftigen Aktionen die Ziel-Experience und den konkreten Scope prüfen. Die Studio-Einstellung für API-Dienste bleibt ungeprüft. Für Phase 0 sind keine zusätzlichen Cloud-Rechte erforderlich.

## Werkzeugkatalog

- Websuche, arXiv-Literatursuche, PDF-Ansicht, Firecrawl-Websuche, Paper-Inspektion und verwandte Arbeiten sind gelistet. Außer der Papiersuche gab es keine inhaltliche Testrecherche.
- Für Sefaria, Zotero und Crossref war kein eigener Connector sichtbar. Öffentliche HTTP-Zugänge und mögliche API-Schlüssel wurden nicht geprüft. Bei Bedarf zuerst die jeweilige Zugriffsmöglichkeit klären.
- Die Sitzung bietet Agentenstart, Nachrichten und Folgeaufträge. Vier Plätze einschließlich Hauptagent erlauben bis zu drei zusätzliche Agenten. Die Modellabfrage listete GPT-6.3 Astra, GPT-6.2 Astra/Sol, GPT-6.1 Terra/Sol, GPT-6 Astra/Sol/Luna und GPT-5.6 Luna. Kein Starttest durchgeführt.
- Die Rollen in AGENTS.md sind Arbeitsbeschreibungen. Es wurden keine spezialisierten Agenten installiert oder gestartet.
