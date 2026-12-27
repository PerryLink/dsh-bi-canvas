# dsh-bi-canvas

[简体中文](README.md) | English

> Self-contained local BI dashboard builder with deterministic aggregation, zero-CDN HTML rendering, and bundle validation (`perrylink-bi-canvas`).

<!-- automd:compat -->
- **DSH Compatibility**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Data Flow**: 100% local CSV/JSON ingestion and self-contained HTML output; zero external CDN dependencies
- **License**: Apache-2.0
<!-- /automd:compat -->

## Overview

`dsh-bi-canvas` lets DeepSeek Harness turn local CSV or JSON tables into clean, interactive, single-file HTML dashboards that open reliably offline. Every KPI and chart series is computed deterministically in code—never hallucinated by an LLM—and validated before delivery.

## Quick Start

Install the plugin in DeepSeek Harness:

```bash
dsh plugin add dsh-bi-canvas
```

Or configure it in `cordis.patch.yml`:

```yaml
plugins:
  perrylink-bi-canvas:
    outputDir: ./dashboards
    offlineOnly: true
```

**First prompt to try**:

> Load `sales_q1.csv`, aggregate monthly revenue and margin by region, render a self-contained offline HTML dashboard, and validate that the bundle has zero external CDN links.

## Core Capabilities

- **Multi-Table Ingestion**: Loads CSV/JSON datasets, infers column types, and reports null/schema stats (`bi_load_tables`).
- **Deterministic Aggregation Engine**: Runs group-by, sum, avg, count, percentile, and ratio queries in TypeScript (`bi_aggregate_query`).
- **Offline-First HTML Dashboard**: Renders KPI cards, inline SVG charts, and filterable tables into a single portable HTML file (`bi_render_dashboard`).
- **Bundle Integrity Validator**: Verifies zero broken tags, zero external CDN URLs, and exact KPI parity against source aggregates (`bi_validate_bundle`).

## How It Works

1. Load source tables with `bi_load_tables`.
2. Compute exact chart series and KPIs via `bi_aggregate_query`.
3. Render the single-file dashboard via `bi_render_dashboard` and audit it with `bi_validate_bundle`.

## Tools

| Tool | Purpose | Side Effects |
| --- | --- | --- |
| `bi_load_tables` | Load CSV/JSON datasets and inspect inferred schema and row statistics | Caches table in session |
| `bi_aggregate_query` | Execute deterministic group-by, filter, sort, and metric aggregations | Read-only |
| `bi_render_dashboard` | Render a self-contained single-file HTML dashboard with inline charts | Writes HTML file |
| `bi_validate_bundle` | Audit generated HTML for offline compliance, CSP hygiene, and data parity | Read-only |

## Configuration

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `outputDir` | `string` | `./dashboards` | Output directory for generated HTML dashboards |
| `offlineOnly` | `boolean` | `true` | Enforce zero external script/stylesheet links |

## Security & Privacy Boundaries

- **Zero External CDNs**: Generated HTML bundles work in air-gapped environments and never phone home.
- **XSS-Safe Rendering**: Escapes all user data values before embedding into HTML/SVG templates.

## Compatibility

Tested against DeepSeek Harness `0.4.0-rc.1`, `@deepseek-ai/cordis` `4.2.x`, and Node.js `24.9+`.

## FAQ

**Why compute aggregates in `bi_aggregate_query` instead of letting the LLM summarize the CSV?**
Code-computed aggregations guarantee exact totals, percentages, and chart coordinates with zero arithmetic drift.

## Ecosystem

Part of the **PerryLink DSH Plugin Ecosystem**. Pairs seamlessly with `dsh-sqlbox`, `dsh-ecom-recon`, `dsh-bill-audit`, and `dsh-artifact-bus`.

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under the **Apache-2.0** License.

<!-- automd:footer -->
