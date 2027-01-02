# Local BI Canvas (`dsh-bi-canvas`)

> **Local multi-table join & aggregation · Zero-CDN single-file interactive HTML · Embedded query provenance**

`dsh-bi-canvas` (Cordis ID `perrylink-bi-canvas`) brings deterministic local multi-table aggregation and self-contained interactive HTML dashboard authoring to DeepSeek Harness (DSH). Load local CSV/JSON tables, compute grouped metrics, and export a single `.html` file with inline CSS, scripts, SVG charts, and collapsible query provenance that opens offline in any browser.

## What It Solves

- **Cloud BI data exposure**: Parsing, aggregation, rendering, and bundle validation run strictly offline on the local machine.
- **Broken external assets in air-gapped sharing**: Exports zero external CDN scripts or fonts—every asset is inlined.
- **Untraceable numbers in stakeholder reviews**: Embeds source tables, row counts, filters, and aggregation formulas, while `bi_validate_bundle` enforces bundle size limits (default `< 5 MB`) and self-contained integrity.

## Key Capabilities (4 Tools)

1. `bi_load_tables` (R0 read-only): Loads local CSV/JSON tables and profiles column types and row counts.
2. `bi_aggregate_query` (R0 read-only): Runs deterministic filtering, grouping, and aggregations.
3. `bi_render_dashboard` (R1 local write): Renders a zero-CDN single-file interactive HTML dashboard with embedded provenance.
4. `bi_validate_bundle` (R0 read-only): Audits bundle size, zero external URLs, and inline script integrity.

## Privacy & Security Boundaries

- **Execution isolation (`Plugin Local-Only`)**: Zero outbound calls and strict HTML escaping on all rendered cell values and titles.
- **End-to-end data boundary (`Egress: Unknown (Host-Managed)`)**: Aggregated summaries and validation reports enter the host LLM context according to the host model endpoint.
- **Scale guidance**: Pre-aggregate multi-million-row datasets via `dsh-sqlbox` before dashboard rendering.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```
