<div align="center">

# dsh-bi-canvas

**Lokale Mehrtabellen-Aggregation und Zero-CDN Einzeldatei-HTML-BI-Dashboards für DSH 0.4.x**

DSH 0.4.x · v0.1.3 · Plugin Local-Only · Zero-Config

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · **Deutsch** · [Русский](README-ru.md)

</div>

`dsh-bi-canvas` (Cordis ID: `perrylink-bi-canvas`) lädt mehrere lokale CSV/JSON-Tabellen, führt deterministische Filterungen, Gruppierungen, Aggregationen und Basis-Joins aus, erzeugt ein eigenständiges interaktives HTML-BI-Dashboard ohne externes CDN (mit KPI-Karten, Filtern, sortierbaren Tabellen, Inline-SVG-Diagrammen und einklappbarer Abfrageherkunft) und prüft das erzeugte Bundle.

## Kernfunktionen

- **Lokales Mehrtabellen-Profiling**: Lädt lokale CSV/JSON-Tabellen und analysiert Spaltentypen sowie Zeilenanzahlen.
- **Deterministische Aggregation & Joins**: Führt `where`-Filter, `groupBy`, `sum/avg/count/min/max`-Aggregationen und Basis-Joins lokal aus.
- **Zero-CDN Einzeldatei-HTML-Dashboards**: Erstellt eine offline lauffähige HTML-Datei mit KPI-Karten, Filtern, sortierbaren Tabellen, Inline-SVGs und Abfrageherkunft.
- **Integrierte Bundle-Prüfung**: Prüft Dateigröße (Standard `< 5 MB`), Freiheit von externen URLs/CDNs und Integrität der Inline-Skripte.

## Werkzeuge

| Werkzeug | Risikostufe | Beschreibung |
| --- | --- | --- |
| `bi_load_tables` | R0 Lokal nur lesen | Lädt mehrere lokale CSV/JSON-Tabellen und ermittelt Spaltentypen sowie Zeilenzahlen |
| `bi_aggregate_query` | R0 Lokal nur lesen | Führt deterministische Filter (`where`), Gruppierungen (`groupBy`), Aggregationen (sum/avg/count/min/max) und Basis-Joins aus |
| `bi_render_dashboard` | R1 Lokal schreiben | Erstellt ein Zero-CDN Einzeldatei-HTML-Dashboard mit KPI-Karten, Filtern, sortierbaren Tabellen, Inline-SVGs und Herkunft |
| `bi_validate_bundle` | R0 Lokal nur lesen | Prüft HTML-Bundle-Größe (Standard `< 5 MB`), Freiheit von externen URLs/CDNs und Inline-Skript-Integrität |

## Schnellinstallation

Voraussetzungen: DSH `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`.

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## Konfiguration

Dieses Plugin ist vollständig ohne Konfiguration einsatzbereit. Es werden weder Konfigurationsschlüssel noch API-Token oder externe Endpunkte benötigt.

## Sicherheit & Datengrenzen

- **Ausführungsisolation**: `Plugin Local-Only` — keinerlei externe Netzwerk- oder CDN-Aufrufe, striktes HTML-Escaping, alle Daten bleiben lokal.
- **Ende-zu-Ende-Datengrenze**: `Egress: Unknown (Host-Managed)` — Modellinferenz und Kontext-Egress werden durch die DSH-Host-Laufzeit gesteuert.
- **Skalierungshinweis**: Tabellen mit Millionen Zeilen sollten vorab mit `dsh-sqlbox` voraggregiert werden.

## Dokumentation & Lizenz

- Marktbeschreibung (ZH): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Marktbeschreibung (EN): [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: [LICENSE](LICENSE)
