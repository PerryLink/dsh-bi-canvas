<div align="center">

# dsh-bi-canvas

**Local multi-table aggregation and zero-CDN single-file interactive BI dashboards for DSH 0.4.x**

DSH 0.4.x · v0.1.3 · Plugin Local-Only · Zero-Config

[简体中文](README.md) · **English** · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas` (Cordis ID: `perrylink-bi-canvas`) brings deterministic local BI reporting to DSH 0.4.x. It loads multiple local CSV/JSON tables, runs reproducible filtering, grouping, aggregations, and basic joins, renders a self-contained zero-CDN interactive HTML dashboard (with KPI cards, filters, sortable tables, inline SVG charts, and collapsible query provenance), and audits the output bundle for size and offline safety.

## Key Features

- **Multi-Table Local Profiling**: Loads multiple local CSV/JSON tables and profiles column types and row counts.
- **Deterministic Aggregations & Joins**: Runs `where` filters, `groupBy` clauses, `sum/avg/count/min/max` aggregations, and basic joins locally.
- **Zero-CDN Interactive HTML Dashboards**: Outputs a single offline HTML file featuring KPI cards, interactive filters, sortable tables, inline SVG charts, and collapsible query provenance.
- **Built-In Bundle Auditing**: Validates output bundle size (default `< 5 MB`), zero external URLs or CDN references, and inline script integrity.

## Tools Overview

| Tool | Risk Level | Description |
| --- | --- | --- |
| `bi_load_tables` | R0 Local Read-Only | Loads multiple local CSV/JSON tables and profiles column types and row counts |
| `bi_aggregate_query` | R0 Local Read-Only | Runs deterministic filtering (`where`), grouping (`groupBy`), aggregations (sum/avg/count/min/max), and basic joins |
| `bi_render_dashboard` | R1 Local Write | Renders a zero-CDN single-file interactive HTML dashboard with KPI cards, filters, sortable tables, inline SVG charts, and query provenance |
| `bi_validate_bundle` | R0 Local Read-Only | Audits generated HTML bundle size (default `< 5 MB`), zero external URLs/CDN, and inline script integrity |

## Quick Install

Requirements: DSH `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`.

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## Configuration

This plugin is zero-config and works out of the box. No configuration keys, API tokens, or remote endpoints are required.

## Security & Data Boundaries

- **Execution Isolation**: `Plugin Local-Only` — zero external network calls, zero CDN assets, and strict HTML escaping; all inputs and generated dashboards remain strictly local.
- **End-to-End Data Boundary**: `Egress: Unknown (Host-Managed)` — model inference and host context egress are governed by the DSH host runtime.
- **Scale Guidance**: For multi-million-row source tables, pre-aggregate them via `dsh-sqlbox` before rendering dashboards with this plugin.

## Documentation & License

- Market Listing (ZH): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Market Listing (EN): [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: [LICENSE](LICENSE)
