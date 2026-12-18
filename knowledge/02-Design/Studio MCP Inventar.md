---
phase: 2
stand: 2026-12-18
status: in Prüfung
tags: [sefirot, design, phase2]
---
# Studio MCP Inventar

[[Technical Design Document]] · [[Security Architecture]] · [[Zugriffe]]

Momentaufnahme 18.12.2026 im lokalen Werkzeugkatalog. **50 gelistete Funktionen**. Nur die erste Zeile wurde von der Leitung in dieser Phase erfolgreich aufgerufen. Die übrigen Einträge sind für die Planung nach Einsatzzweck geordnet. Die Sichtbarkeit einer Funktion bestätigt weder Berechtigung noch Verfügbarkeit eines Kontingents oder Qualität eines Ergebnisses.

| Gruppe | Anzahl | Werkzeugnamen |
| --- | ---: | --- |
| Lesend erfolgreich | 7 | `list_roblox_studios`, `list_roblox_skills`, `get_roblox_skill`, `get_best_practices`, `get_permissions`, `get_studio_state`, `http_get` |
| Inspektion und Suche | 11 | `get_console_output`, `inspect_instance`, `list_place`, `list_plugin_actions`, `list_plugin_guis`, `script_grep`, `script_read`, `script_search`, `search_asset`, `search_game_tree`, `wait_job_finished` |
| Aufnahmen und Dateien | 5 | `capture_plugin_gui`, `screen_capture`, `video_capture`, `store_image`, `upload_image` |
| Sitzung und Interaktion | 7 | `character_navigation`, `close_place`, `open_place`, `open_plugin`, `start_stop_play`, `user_keyboard_input`, `user_mouse_input` |
| Programm- und Inhaltsänderungen | 8 | `auto_setup_avatar`, `create_skill`, `edit_skill`, `execute_luau`, `insert_asset`, `multi_edit`, `save_place`, `segment_mesh` |
| Generierung | 8 | `generate_animation`, `generate_animation_from_video`, `generate_avatar`, `generate_material`, `generate_mesh`, `generate_procedural_model`, `generate_scene`, `generate_texture` |
| Externe oder delegierte Aktionen | 4 | `open_cloud_invoke`, `request_permission_change`, `subagent`, `submit_feedback` |

## Integration ohne Abhängigkeit im Spiel

1. Vor Arbeit an Studio die Instanzliste neu abrufen. Eine Instanz befand sich im Edit-Modus. Ihre Zuordnung zu SEFIROT bleibt unbestätigt. Keine feste Sitzungs-ID in Spezifikation, Build oder Versionskontrolle übernehmen.
2. Skills und Empfehlungen je Thema laden, Anleitungen mit dem aktuellen Creator Hub vergleichen. Berechtigungen nur abfragen. Die ältere Übersicht in [[Zugriffe]] ist eine Momentaufnahme. Insbesondere verbietet die aktuell gelesene Konfiguration den allgemeinen Studio-Plugin-API-Zugriff. Das klärt nicht, ob eine manuell installierte Rojo-Erweiterung funktioniert.
3. Erst bei Entwicklungsauftrag Testkopie und Ziel abgleichen. Dateisynchronisierung und manuelle Studio-Änderungen niemals gleichzeitig für denselben Pfad verwenden. Für die spätere Prüfung zuerst Baum und Quellstand vergleichen, dann Testlauf mit dokumentierten Eingaben. Lokal reproduzierbare Prüfschritte bleiben bei fehlendem MCP möglich.
4. Generierung und Upload getrennt bewerten. Vor jedem künftigen Versuch Kosten, Lizenzen, Rechte an Eingaben und Zielkonto klären. Keine Quelltexte, Bilder oder Daten an Dritte übertragen, um die Verfügbarkeit zu testen. Weder generierte Assets noch Dienste sind Teil der Laufzeit.

**Abnahme** · Die spätere Testleitung protokolliert Werkzeug, Version oder Datum, Zweck, Ergebnis und betroffene Testkopie. Bei unklarer Zuordnung oder fehlender Berechtigung entfällt der schreibende Schritt. Keine automatische Rechteerweiterung oder Veröffentlichung.
