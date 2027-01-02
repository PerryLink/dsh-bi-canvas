<div align="center">

# dsh-bi-canvas

**面向 DSH 0.4.x 的本地多表聚合查询与零 CDN 单文件交互式 BI 看板插件**

DSH 0.4.x · v0.1.2 · Plugin Local-Only · 零配置

**简体中文** · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas`（Cordis ID：`perrylink-bi-canvas`）面向内网与本地数据分析场景，支持直接加载本地多张 CSV/JSON 数据表、执行确定性筛选/分组/聚合与基础关联查询，并将结果渲染为零外部 CDN 依赖的单文件交互式 HTML 看板（含 KPI 卡片、筛选控件、可排序表格、内联 SVG 图表与可折叠查询溯源），同时内置输出包体合规校验。

## 核心能力

- **本地多表加载与画像**：读取多张本地 CSV/JSON 数据表，自动识别列类型、行数与字段结构。
- **确定性聚合与基础关联**：支持 `where` 条件筛选、`groupBy` 分组、`sum/avg/count/min/max` 聚合与基础表关联，结果完全可复现。
- **零 CDN 单文件交互看板**：生成离线可打开的单文件 HTML，内置 KPI 卡片、交互筛选、可排序表格、内联 SVG 图表与可折叠查询溯源。
- **产物包体安全校验**：自动检查 HTML 包体大小（默认 `< 5 MB`）、零外链/零 CDN 资源以及内联脚本完整性。

## 工具一览

| 工具名 | 风险等级 | 说明 |
| --- | --- | --- |
| `bi_load_tables` | R0 本地只读 | 加载多张本地 CSV/JSON 数据表并生成列类型与行数画像 |
| `bi_aggregate_query` | R0 本地只读 | 执行确定性筛选（`where`）、分组（`groupBy`）、聚合（sum/avg/count/min/max）与基础关联 |
| `bi_render_dashboard` | R1 本地写入 | 渲染零 CDN 单文件交互式 HTML 看板（KPI 卡片、筛选器、排序表、内联 SVG 图表与查询溯源） |
| `bi_validate_bundle` | R0 本地只读 | 审计生成的 HTML 看板体积（默认 `< 5 MB`）、零外链/零 CDN 与内联脚本完整性 |

## 快速安装

环境要求：DSH `>=0.4.0-rc.1 <0.5.0-0`，Node.js `^24.22.3 || >=26.13.1`。

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## 配置说明

本插件采用零配置设计，开箱即用，无需在 DSH 插件配置中填写任何必填或可选配置项，也不需要外部 API 密钥或远程服务端点。

## 安全与数据边界

- **执行隔离级别**：`Plugin Local-Only` —— 插件自身零外网请求、零外部 CDN 依赖，HTML 渲染执行严格转义，所有数据与输出文件仅驻留本地。
- **端到端数据边界**：`Egress: Unknown (Host-Managed)` —— 模型推理与宿主上下文传输边界由 DSH 宿主环境统一管理。
- **规模与前置建议**：面向本地中小型明细与汇总表；若原始数据达到数百万行级，建议先通过 `dsh-sqlbox` 完成预聚合后再交给本插件渲染看板。

## 更多文档与许可

- 中文市场说明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英文市场说明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 截图分镜与采集计划：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 开源许可：[LICENSE](LICENSE)
