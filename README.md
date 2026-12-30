# dsh-bi-canvas

[![npm version](https://img.shields.io/npm/v/dsh-bi-canvas?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-bi-canvas)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-bi-canvas?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-bi-canvas?ref=badge)

简体中文 | [English](README-en.md)

**面向 DeepSeek Harness 的本地多表聚合与零外网单文件交互 HTML 看板插件：支持多表关联汇总、生成离线可筛选/排序/下钻的交互看板并内嵌数据口径溯源，发给同事双击浏览器即可查看。**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero native deps
<!-- /automd:compat -->

> **双轴隐私边界**：轴1 执行隔离：`Plugin Local-Only`（多表读取、聚合运算、HTML 渲染与产物校验均在本地离线完成，生成的 HTML 零外网 CDN 请求）；轴2 端到端数据边界：`Egress: Unknown (Host-Managed)`（聚合摘要与看板校验结果会进入宿主 LLM 上下文，取决于宿主机模型端点）。

## 简介

`dsh-bi-canvas`（Cordis 行 ID `perrylink-bi-canvas`）面向数据分析师、运营与业务主管。无需部署 Metabase/Superset，也不必把公司经营数据上传到第三方在线 BI 平台：直接在本地加载多张 CSV/JSON 表完成确定性分组聚合与关联计算，一键渲染出零外网 CDN 依赖的单文件交互 HTML 看板（含 KPI 卡片、筛选器、可排序表格与纯内联 SVG 图表），底部附带可折叠的数据口径与查询溯源区，并自动校验打包体积与自包含完整性。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

2. 确认 profile 中已挂载 `perrylink-bi-canvas`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-bi-canvas'
```

### 装完后第一句试试

> 加载 `./data/orders.csv` 和 `./data/channels.csv`，按渠道和月份汇总 GMV 与订单数，生成一个零外网依赖的单文件交互 HTML 看板，并校验文件体积和内联完整性。

卸载请执行 `dsh plugin --profile <name> remove dsh-bi-canvas`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **本地多表加载与确定性聚合**：支持分组（`groupBy`）、过滤（`where`）、求和/均值/计数/最值聚合及基础表关联。
- **零外网 CDN 单文件 HTML**：所有 CSS、交互脚本与 SVG 图表完全内联，内网断网环境双击浏览器即可打开筛选和排序。
- **双轨防膨胀与体积校验**：强制“预聚合指标 + 有界抽样明细”防 HTML 膨胀，`bi_validate_bundle` 自动校验无外部脚本引用且体积低于阈值（默认 `< 5 MB`）。
- **可折叠数据口径溯源**：看板底部记录源表名称、行数、过滤条件与聚合公式，汇报时任何数字一秒可核对。

## 工作原理

`bi_load_tables` 解析本地表并输出列类型与行数画像；`bi_aggregate_query` 执行确定性聚合返回轻量指标集；`bi_render_dashboard` 将指标与抽样明细编译为自包含单文件 HTML 并原子落盘；`bi_validate_bundle` 静态扫描产物确认零外部 CDN、无语法损坏且体积合规。

## 命令、工具与界面

插件注册 4 个核心工具（产出可在任意浏览器打开的独立交互 HTML 看板）：

| 工具名 | 权限/风险 | 用途 |
| --- | --- | --- |
| `bi_load_tables` | R0（只读） | 加载多张本地 CSV/JSON 表并探测列类型与数据概览 |
| `bi_aggregate_query` | R0（只读） | 执行确定性过滤、分组与聚合计算，输出结构化指标 |
| `bi_render_dashboard` | R1（本地写入） | 渲染零外网 CDN 的单文件交互 HTML 看板并附数据口径溯源 |
| `bi_validate_bundle` | R0（只读） | 校验生成 HTML 的体积上限、无外部依赖与内联脚本完整性 |

## 配置

```yaml
- insert:
    - id: perrylink-bi-canvas
      name: 'dsh-bi-canvas'
```

## 安全边界、权限与已知限制

- **零外网依赖保证**：生成的 HTML 不引用任何第三方 CDN 脚本或字体，杜绝内网打不开或数据外泄。
- **HTML 注入防护**：所有注入看板的业务字段与标题均经过严格转义，防止恶意单元格内容破坏页面结构。
- **超大规模表提示**：单机千万行级数仓查询建议先由 `dsh-sqlbox` 预聚合导出后再交由本插件出看板。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer Dependencies**：`@deepseek-ai/dsh-tools >=0.4.0-rc.1 <0.5.0-0`、`@deepseek-ai/cordis >=4.0.5 <5.0.0`

## FAQ

- **发给不懂技术的领导，需要他们装环境吗？**
  不需要。导出的就是一个独立 `.html` 文件，微信或邮件发过去后双击用 Chrome/Edge 即可离线交互查看。
- **为什么要有 `bi_validate_bundle`？**
  用于在发给外部前自动拦截体积超标、意外混入外链资源或空图表等交付事故。
- **支持中文表头和 GB18030 CSV 吗？**
  支持 UTF-8 / BOM 与常见中文表头字段。

## 生态与互操作

可与 `dsh-sqlbox`（数据库预聚合）、`dsh-data-quality`（入模前数据质量体检）、`dsh-ecom-recon`（电商毛利看板）及 `dsh-bill-audit`（个人收支看板）协同使用。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 Apache-2.0 许可证发布。

<!-- automd:footer -->
© PerryLink · Apache-2.0 · `dsh-bi-canvas`
<!-- /automd:footer -->
