import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { BiCanvasEngine } from '../lib/core/engine.js'

test('BiCanvasEngine: multi-table join, aggregation, offline HTML render & bundle validation', async () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'dsh-bi-canvas-test-'))
  const ordersCsv = path.join(dir, 'orders.csv')
  const skuCsv = path.join(dir, 'skus.csv')

  writeFileSync(
    ordersCsv,
    ['order_id,sku,revenue', 'O1,A,120', 'O2,A,80', 'O3,B,300'].join('\n'),
    'utf8',
  )
  writeFileSync(
    skuCsv,
    ['sku,category', 'A,咖啡', 'B,茶饮'].join('\n'),
    'utf8',
  )

  const engine = new BiCanvasEngine()
  await engine.loadTables([
    { name: 'orders', filePath: ordersCsv },
    { name: 'skus', filePath: skuCsv },
  ])

  const agg = engine.aggregate({
    table: 'orders',
    joinTable: 'skus',
    joinLeftKey: 'sku',
    joinRightKey: 'sku',
    joinType: 'inner',
    groupBy: 'category',
    metricColumn: 'revenue',
    op: 'sum',
  })

  assert.equal(agg.groups.length, 2)
  assert.equal(agg.groups[0].key, '茶饮')
  assert.equal(agg.groups[0].value, 300)
  assert.equal(agg.groups[1].key, '咖啡')
  assert.equal(agg.groups[1].value, 200)

  const htmlPath = path.join(dir, 'dashboard.html')
  await engine.renderDashboardHtml({ title: '品类销售看板', aggregate: agg, outputPath: htmlPath })
  const check = await engine.validateBundle(htmlPath)
  assert.equal(check.valid, true)
  assert.equal(check.externalAssetHits.length, 0)
  assert.equal(check.hasProvenanceSection, true)
})
