import { randomBytes } from 'node:crypto'
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

export type RowObject = Record<string, string | number | boolean | null>

export interface LoadedTable {
  name: string
  sourcePath: string
  columns: string[]
  rows: RowObject[]
}

export interface AggregateSpec {
  table: string
  joinTable?: string
  joinLeftKey?: string
  joinRightKey?: string
  joinType?: 'inner' | 'left'
  groupBy: string
  metricColumn: string
  op: 'sum' | 'avg' | 'count' | 'min' | 'max'
}

export interface AggregateResult {
  querySummary: string
  groupBy: string
  metricLabel: string
  totalSourceRows: number
  groups: Array<{ key: string; value: number; count: number }>
  sampleRows: RowObject[]
}

export interface BundleValidationResult {
  valid: boolean
  sizeBytes: number
  maxBytes: number
  externalAssetHits: string[]
  hasProvenanceSection: boolean
}

const MAX_HTML_BUNDLE_BYTES = 5 * 1024 * 1024

function decodeSmartText(buf: Buffer): string {
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    return buf.subarray(3).toString('utf8')
  }
  const utf8 = buf.toString('utf8')
  if (!utf8.includes('\ufffd')) return utf8
  try {
    return new TextDecoder('gb18030').decode(buf)
  } catch {
    return utf8
  }
}

function splitCsvLine(line: string): string[] {
  const out: string[] = []
  let cur = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"'
        i += 1
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  out.push(cur.trim())
  return out
}

function parseCell(raw: string): string | number | null {
  if (raw === '') return null
  const num = Number(raw.replace(/,/g, ''))
  if (Number.isFinite(num) && /^-?\d+(?:\.\d+)?$/.test(raw.replace(/,/g, ''))) {
    return num
  }
  return raw
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

async function atomicWrite(targetPath: string, content: string): Promise<void> {
  await mkdir(path.dirname(targetPath), { recursive: true })
  const tmp = `${targetPath}.${process.pid}.${randomBytes(4).toString('hex')}.tmp`
  await writeFile(tmp, content, 'utf8')
  await rename(tmp, targetPath)
}

export class BiCanvasEngine {
  private readonly tables = new Map<string, LoadedTable>()

  async loadTables(inputs: Array<{ name: string; filePath: string }>): Promise<Array<{ name: string; rows: number; columns: string[] }>> {
    const summary: Array<{ name: string; rows: number; columns: string[] }> = []
    for (const item of inputs) {
      const resolved = path.resolve(item.filePath)
      const buf = await readFile(resolved)
      const text = decodeSmartText(buf)
      let rows: RowObject[] = []
      let columns: string[] = []

      if (resolved.toLowerCase().endsWith('.json')) {
        const parsed = JSON.parse(text)
        if (!Array.isArray(parsed)) throw new Error(`${item.filePath}: JSON table must be an array of objects.`)
        rows = parsed as RowObject[]
        columns = rows.length > 0 ? Object.keys(rows[0]) : []
      } else {
        const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0)
        if (lines.length === 0) throw new Error(`${item.filePath}: empty CSV file.`)
        columns = splitCsvLine(lines[0])
        for (let i = 1; i < lines.length; i += 1) {
          const vals = splitCsvLine(lines[i])
          const row: RowObject = {}
          columns.forEach((col, idx) => {
            row[col] = parseCell(vals[idx] ?? '')
          })
          rows.push(row)
        }
      }

      const table: LoadedTable = { name: item.name.trim(), sourcePath: resolved, columns, rows }
      this.tables.set(table.name, table)
      summary.push({ name: table.name, rows: rows.length, columns })
    }
    return summary
  }

  aggregate(spec: AggregateSpec): AggregateResult {
    const left = this.tables.get(spec.table)
    if (!left) throw new Error(`Table "${spec.table}" is not loaded. Call bi_load_tables first.`)

    let workingRows: RowObject[] = left.rows
    let provenance = `FROM ${left.name} (${left.rows.length} rows)`

    if (spec.joinTable && spec.joinLeftKey && spec.joinRightKey) {
      const right = this.tables.get(spec.joinTable)
      if (!right) throw new Error(`Join table "${spec.joinTable}" is not loaded.`)
      const rightIndex = new Map<string, RowObject[]>()
      for (const r of right.rows) {
        const k = String(r[spec.joinRightKey] ?? '')
        const bucket = rightIndex.get(k) ?? []
        bucket.push(r)
        rightIndex.set(k, bucket)
      }
      const joined: RowObject[] = []
      const joinType = spec.joinType ?? 'left'
      for (const l of left.rows) {
        const k = String(l[spec.joinLeftKey] ?? '')
        const matches = rightIndex.get(k)
        if (matches && matches.length > 0) {
          for (const r of matches) {
            joined.push({ ...r, ...l })
          }
        } else if (joinType === 'left') {
          joined.push({ ...l })
        }
      }
      workingRows = joined
      provenance += ` ${joinType.toUpperCase()} JOIN ${right.name} ON ${spec.joinLeftKey}=${spec.joinRightKey}`
    }

    const buckets = new Map<string, { sum: number; count: number; min: number; max: number }>()
    for (const row of workingRows) {
      const key = String(row[spec.groupBy] ?? '(empty)')
      const numVal = Number(row[spec.metricColumn] ?? 0)
      const safeNum = Number.isFinite(numVal) ? numVal : 0
      let b = buckets.get(key)
      if (!b) {
        b = { sum: 0, count: 0, min: safeNum, max: safeNum }
        buckets.set(key, b)
      }
      b.sum += safeNum
      b.count += 1
      if (safeNum < b.min) b.min = safeNum
      if (safeNum > b.max) b.max = safeNum
    }

    const groups = [...buckets.entries()]
      .map(([key, b]) => {
        let value = b.sum
        if (spec.op === 'avg') value = b.count > 0 ? b.sum / b.count : 0
        else if (spec.op === 'count') value = b.count
        else if (spec.op === 'min') value = b.min
        else if (spec.op === 'max') value = b.max
        return { key, value: Number(value.toFixed(2)), count: b.count }
      })
      .sort((a, b) => b.value - a.value)

    return {
      querySummary: `SELECT ${spec.groupBy}, ${spec.op.toUpperCase()}(${spec.metricColumn}) ${provenance} GROUP BY ${spec.groupBy}`,
      groupBy: spec.groupBy,
      metricLabel: `${spec.op.toUpperCase()}(${spec.metricColumn})`,
      totalSourceRows: workingRows.length,
      groups,
      sampleRows: workingRows.slice(0, 50),
    }
  }

  async renderDashboardHtml(params: {
    title: string
    aggregate: AggregateResult
    outputPath: string
  }): Promise<{ outputPath: string; sizeBytes: number }> {
    const payload = JSON.stringify({
      title: params.title,
      groupBy: params.aggregate.groupBy,
      metricLabel: params.aggregate.metricLabel,
      querySummary: params.aggregate.querySummary,
      totalSourceRows: params.aggregate.totalSourceRows,
      groups: params.aggregate.groups,
      sampleRows: params.aggregate.sampleRows,
    }).replace(/</g, '\\u003c')

    const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${escapeHtml(params.title)}</title>
<style>
  :root { --bg:#f7f8fa; --card:#ffffff; --ink:#1f2937; --muted:#6b7280; --accent:#2563eb; --border:#e5e7eb; }
  body { margin:0; font-family:system-ui,-apple-system,"Segoe UI",sans-serif; background:var(--bg); color:var(--ink); padding:24px; }
  .wrap { max-width:1040px; margin:0 auto; display:grid; gap:16px; }
  .card { background:var(--card); border:1px solid var(--border); border-radius:12px; padding:18px 20px; }
  h1 { margin:0 0 6px; font-size:22px; }
  .meta { color:var(--muted); font-size:13px; }
  .controls { display:flex; gap:10px; flex-wrap:wrap; margin-bottom:12px; }
  input, select, button { padding:7px 10px; border:1px solid var(--border); border-radius:8px; font-size:13px; }
  button { background:var(--accent); color:#fff; border:none; cursor:pointer; }
  table { width:100%; border-collapse:collapse; font-size:13px; }
  th, td { text-align:left; padding:8px 10px; border-bottom:1px solid var(--border); }
  th { background:#f9fafb; cursor:pointer; }
  .bar-row { display:grid; grid-template-columns:160px 1fr 90px; align-items:center; gap:10px; margin:6px 0; font-size:13px; }
  .bar-track { background:#eff6ff; border-radius:6px; height:18px; overflow:hidden; }
  .bar-fill { background:var(--accent); height:100%; border-radius:6px; }
  details { font-size:12px; color:var(--muted); }
  code { background:#f3f4f6; padding:2px 6px; border-radius:4px; }
</style>
</head>
<body>
<div class="wrap">
  <div class="card">
    <h1>${escapeHtml(params.title)}</h1>
    <div class="meta" id="subtitle"></div>
  </div>
  <div class="card">
    <div class="controls">
      <input id="q" placeholder="搜索分组关键字..." />
      <select id="sort"><option value="desc">按指标降序</option><option value="asc">按指标升序</option><option value="key">按名称排序</option></select>
      <button id="csvBtn">导出当前视图 CSV</button>
    </div>
    <div id="chart"></div>
  </div>
  <div class="card">
    <table><thead><tr><th>${escapeHtml(params.aggregate.groupBy)}</th><th>${escapeHtml(params.aggregate.metricLabel)}</th><th>记录数</th></tr></thead><tbody id="tbody"></tbody></table>
  </div>
  <div class="card">
    <details open>
      <summary>数据口径与查询溯源（Provenance）</summary>
      <p>查询口径：<code>${escapeHtml(params.aggregate.querySummary)}</code></p>
      <p>源表总行数：${params.aggregate.totalSourceRows} 行；单文件零外网 CDN，离线双击可用。</p>
    </details>
  </div>
</div>
<script>
const DATA = ${payload};
document.getElementById('subtitle').textContent = DATA.metricLabel + ' · 共 ' + DATA.groups.length + ' 个分组 · 源数据 ' + DATA.totalSourceRows + ' 行';
const qEl = document.getElementById('q');
const sortEl = document.getElementById('sort');
const chartEl = document.getElementById('chart');
const tbodyEl = document.getElementById('tbody');

function filtered() {
  const kw = qEl.value.trim().toLowerCase();
  const rows = DATA.groups.filter(g => !kw || g.key.toLowerCase().includes(kw));
  const mode = sortEl.value;
  rows.sort((a,b) => mode === 'asc' ? a.value - b.value : mode === 'key' ? a.key.localeCompare(b.key) : b.value - a.value);
  return rows;
}
function render() {
  const rows = filtered();
  const maxVal = Math.max(1, ...rows.map(r => Math.abs(r.value)));
  chartEl.innerHTML = rows.slice(0, 20).map(r =>
    '<div class="bar-row"><div>' + r.key + '</div><div class="bar-track"><div class="bar-fill" style="width:' + Math.round((Math.abs(r.value)/maxVal)*100) + '%"></div></div><div style="text-align:right">' + r.value + '</div></div>'
  ).join('');
  tbodyEl.innerHTML = rows.map(r => '<tr><td>' + r.key + '</td><td>' + r.value + '</td><td>' + r.count + '</td></tr>').join('');
}
qEl.addEventListener('input', render);
sortEl.addEventListener('change', render);
document.getElementById('csvBtn').addEventListener('click', () => {
  const rows = filtered();
  const csv = '\\ufeff' + [DATA.groupBy + ',' + DATA.metricLabel + ',count', ...rows.map(r => '"' + r.key.replace(/"/g,'""') + '",' + r.value + ',' + r.count)].join('\\r\\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'dashboard-export.csv'; a.click();
});
render();
</script>
</body>
</html>
`
    const resolved = path.resolve(params.outputPath)
    await atomicWrite(resolved, html)
    return { outputPath: resolved, sizeBytes: Buffer.byteLength(html, 'utf8') }
  }

  async validateBundle(htmlPath: string): Promise<BundleValidationResult> {
    const resolved = path.resolve(htmlPath)
    const info = await stat(resolved)
    const html = await readFile(resolved, 'utf8')
    const externalMatches = html.match(/(?:src|href)\s*=\s*["']https?:\/\/[^"']+["']/gi) ?? []
    const hasProvenanceSection = /Provenance|查询溯源/.test(html)
    return {
      valid: info.size <= MAX_HTML_BUNDLE_BYTES && externalMatches.length === 0 && hasProvenanceSection,
      sizeBytes: info.size,
      maxBytes: MAX_HTML_BUNDLE_BYTES,
      externalAssetHits: externalMatches,
      hasProvenanceSection,
    }
  }
}
