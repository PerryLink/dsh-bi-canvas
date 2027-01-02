# `dsh-bi-canvas` 截图分镜与本机实拍计划

> **状态**：分镜草案已就绪（待本机实拍）。在真实 `1440×900` PNG 落盘前，11 语 README 严禁嵌入占位 `<img>`。

## 实拍归档路径（`C:\dshcap\`）

- 输出目录：`C:\dshcap\dsh-bi-canvas\`
- 分辨率与格式：`1440×900` PNG（使用脱敏合成订单/渠道表，不含真实公司经营数据）

## 3 幕核心分镜

| 序号 | 目标文件名 | 场景与镜头焦点 | 脱敏与验收要点 |
| :---: | :--- | :--- | :--- |
| 01 | `01-load-and-aggregate.png` | 在 DSH 对话中调用 `bi_load_tables` 与 `bi_aggregate_query` 对合成多表完成按渠道/月份聚合 | 仅展示脱敏样例字段与轻量聚合指标 |
| 02 | `02-offline-html-dashboard.png` | 本地浏览器打开生成的单文件 `.html` 看板，展示 KPI 卡片、筛选器、内联 SVG 图表与底部折叠口径溯源区 | 确认断网/本地 `file://` 打开无缺失资源 |
| 03 | `03-validate-bundle-pass.png` | 展示 `bi_validate_bundle` 校验通过报告（体积 `< 5 MB`、零外部 CDN、脚本完整性 PASS） | 清晰展示自包含安全校验项 |
