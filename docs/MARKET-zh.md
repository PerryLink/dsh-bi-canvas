# 本地多表聚合与零外网 HTML 看板（`dsh-bi-canvas`）

> **本地多表关联聚合 · 零外网 CDN 单文件交互 HTML · 内嵌数据口径与查询溯源**

`dsh-bi-canvas`（Cordis 行 ID `perrylink-bi-canvas`）为 DeepSeek Harness（DSH）提供纯本地的多表聚合与交互式 HTML 看板导出能力。无需部署外部 BI 服务，即可对多张 CSV / JSON 业务表执行确定性过滤、分组与聚合，生成包含 KPI 卡片、筛选排序、内联 SVG 图表与可折叠口径溯源的单文件 `.html` 看板，发给同事双击浏览器即可离线查看。

## 解决什么问题

- **敏感经营数据不便上传云端 BI**：表读取、聚合运算、HTML 渲染与体积校验全程在本地离线完成。
- **内网分享打不开或样式错乱**：生成的 `.html` 零外部 CDN 脚本与字体，所有样式、脚本与 SVG 图表完全内联。
- **汇报口径说不清**：看板底部内嵌可折叠的数据口径溯源区（源表、行数、过滤条件与聚合公式），并由 `bi_validate_bundle` 自动校验体积上限（默认 `< 5 MB`）与内联完整性。

## 核心能力（4 个工具）

1. `bi_load_tables`（R0 只读）：加载多张本地 CSV / JSON 表并探测列类型与数据画像。
2. `bi_aggregate_query`（R0 只读）：执行确定性过滤、分组与聚合计算，输出轻量结构化指标。
3. `bi_render_dashboard`（R1 本地写入）：渲染零外网 CDN 的单文件交互 HTML 看板并附数据口径溯源。
4. `bi_validate_bundle`（R0 只读）：静态扫描产物，校验体积上限、零外链依赖与内联脚本完整性。

## 双轴隐私与安全边界

- **执行隔离（`Plugin Local-Only`）**：零外网请求、零 CDN 依赖，字段与标题均经过严格 HTML 转义防护。
- **端到端数据边界（`Egress: Unknown (Host-Managed)`）**：聚合指标摘要与校验结果会进入宿主 LLM 上下文，取决于宿主机模型端点。
- **规模建议**：千万行级数仓查询建议先经 `dsh-sqlbox` 预聚合导出后再交由本插件渲染看板。

## 快速安装

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```
