import { defineTool } from '@deepseek-ai/dsh-tools'
import type { AggregateResult, BiCanvasEngine } from '../core/engine.js'

function text(value: string): { type: 'text'; text: string }[] {
  return [{ type: 'text', text: value }]
}

function assertNotAborted(fiberSignal?: AbortSignal, execSignal?: AbortSignal): void {
  const signals = [fiberSignal, execSignal].filter((s): s is AbortSignal => Boolean(s))
  if (signals.length === 0) return
  const merged = signals.length === 1 ? signals[0] : AbortSignal.any(signals)
  if (merged.aborted) throw new Error('Operation cancelled')
}

export function createTools(engine: BiCanvasEngine, fiberSignal?: AbortSignal) {
  let lastAggregate: AggregateResult | undefined

  const biLoadTables = defineTool({
    name: 'bi_load_tables',
    isConcurrencySafe: () => false,
    description:
      'Load one or more local CSV/JSON tables into memory with automatic UTF-8 BOM / GB18030 detection.',
    parameters: {
      tables_json: {
        type: 'string',
        required: true,
        description: 'JSON array of { name, filePath }',
      },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          loaded_count: { type: 'number', required: true },
          tables: { type: 'array', items: { type: 'string' }, required: true },
        },
      },
      render: (_args, value) => text(`Loaded ${value.loaded_count} table(s):\n${value.tables.join('\n')}`),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      const inputs = JSON.parse(args.tables_json) as Array<{ name: string; filePath: string }>
      const res = await engine.loadTables(inputs)
      return {
        loaded_count: res.length,
        tables: res.map((t) => `${t.name}: ${t.rows} rows [${t.columns.join(', ')}]`),
      }
    },
  })

  const biAggregateQuery = defineTool({
    name: 'bi_aggregate_query',
    isConcurrencySafe: () => false,
    description:
      'Run deterministic groupBy aggregation (sum/avg/count/min/max) with optional inner/left join across loaded tables.',
    parameters: {
      table: { type: 'string', required: true, description: 'Primary loaded table name' },
      group_by: { type: 'string', required: true, description: 'Grouping column name' },
      metric_column: { type: 'string', required: true, description: 'Numeric column to aggregate' },
      op: { type: 'string', enum: ['sum', 'avg', 'count', 'min', 'max'], required: true, description: 'Aggregation function' },
      join_table: { type: 'string', description: 'Optional right table name to join' },
      join_left_key: { type: 'string', description: 'Left join key column' },
      join_right_key: { type: 'string', description: 'Right join key column' },
      join_type: { type: 'string', enum: ['inner', 'left'], description: 'Join type (default left)' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          query_summary: { type: 'string', required: true },
          group_count: { type: 'number', required: true },
          top_groups: { type: 'array', items: { type: 'string' }, required: true },
        },
      },
      render: (_args, value) => text(`${value.query_summary}\n${value.top_groups.join('\n')}`),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      lastAggregate = engine.aggregate({
        table: args.table,
        groupBy: args.group_by,
        metricColumn: args.metric_column,
        op: args.op,
        joinTable: args.join_table,
        joinLeftKey: args.join_left_key,
        joinRightKey: args.join_right_key,
        joinType: args.join_type,
      })
      return {
        query_summary: lastAggregate.querySummary,
        group_count: lastAggregate.groups.length,
        top_groups: lastAggregate.groups.slice(0, 20).map((g) => `${g.key}: ${g.value} (n=${g.count})`),
      }
    },
  })

  const biRenderDashboard = defineTool({
    name: 'bi_render_dashboard',
    isConcurrencySafe: () => false,
    description:
      'Export the latest aggregated query into a zero-CDN single-file interactive HTML dashboard with live search/sort, CSV export, and embedded query provenance.',
    parameters: {
      title: { type: 'string', required: true, description: 'Dashboard page title' },
      output_path: { type: 'string', required: true, description: 'Destination HTML file path' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          output_path: { type: 'string', required: true },
          size_bytes: { type: 'number', required: true },
        },
      },
      render: (_args, value) => text(`Rendered offline interactive dashboard (${value.size_bytes} bytes): ${value.output_path}`),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      if (!lastAggregate) throw new Error('No aggregation result available. Run bi_aggregate_query first.')
      const res = await engine.renderDashboardHtml({
        title: args.title,
        aggregate: lastAggregate,
        outputPath: args.output_path,
      })
      return { output_path: res.outputPath, size_bytes: res.sizeBytes }
    },
  })

  const biValidateBundle = defineTool({
    name: 'bi_validate_bundle',
    isConcurrencySafe: () => true,
    description:
      'Verify a rendered HTML dashboard meets the <5 MB size ceiling, contains zero external CDN references, and embeds query provenance.',
    parameters: {
      html_path: { type: 'string', required: true, description: 'Path to rendered HTML dashboard' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          valid: { type: 'boolean', required: true },
          size_bytes: { type: 'number', required: true },
          external_asset_count: { type: 'number', required: true },
          has_provenance: { type: 'boolean', required: true },
        },
      },
      render: (_args, value) =>
        text(
          `Bundle ${value.valid ? 'VALID' : 'INVALID'}: ${value.size_bytes} bytes, ${value.external_asset_count} external assets, provenance=${value.has_provenance}`,
        ),
    },
    async execute(args, exec) {
      assertNotAborted(fiberSignal, exec?.signal)
      const res = await engine.validateBundle(args.html_path)
      return {
        valid: res.valid,
        size_bytes: res.sizeBytes,
        external_asset_count: res.externalAssetHits.length,
        has_provenance: res.hasProvenanceSection,
      }
    },
  })

  return [biLoadTables, biAggregateQuery, biRenderDashboard, biValidateBundle]
}
