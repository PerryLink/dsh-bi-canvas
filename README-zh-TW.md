<div align="center">

# dsh-bi-canvas

**面向 DSH 0.4.x 的本地多表聚合查詢與零 CDN 單檔互動式 BI 看板外掛**

DSH 0.4.x · v0.1.2 · Plugin Local-Only · 零配置

[简体中文](README.md) · [English](README-en.md) · **繁體中文** · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas`（Cordis ID：`perrylink-bi-canvas`）專為內網與本地資料分析打造，支援載入多張本地 CSV/JSON 資料表、執行確定性篩選/分組/聚合與基礎關聯查詢，並輸出零外部 CDN 相依的單檔互動式 HTML 看板（含 KPI 卡片、篩選器、可排序表格、內聯 SVG 圖表與可摺疊查詢溯源），同時提供產物包體安全檢核。

## 核心能力

- **本地多表載入與畫像**：讀取多張本地 CSV/JSON 資料表，自動識別欄位型別與列數。
- **確定性聚合與基礎關聯**：支援 `where` 條件篩選、`groupBy` 分組、`sum/avg/count/min/max` 聚合與基礎關聯。
- **零 CDN 單檔互動看板**：輸出可離線開啟的單一 HTML 檔案，內建 KPI 卡片、篩選控制、可排序表格、內聯 SVG 圖表與查詢溯源。
- **產物包體稽核**：自動驗證 HTML 檔案大小（預設 `< 5 MB`）、零外部連結/CDN 與內聯腳本完整性。

## 工具一覽

| 工具名 | 風險等級 | 說明 |
| --- | --- | --- |
| `bi_load_tables` | R0 本地唯讀 | 載入多張本地 CSV/JSON 資料表並剖析欄位型別與列數 |
| `bi_aggregate_query` | R0 本地唯讀 | 執行確定性篩選（`where`）、分組（`groupBy`）、聚合（sum/avg/count/min/max）與基礎關聯 |
| `bi_render_dashboard` | R1 本地寫入 | 渲染零 CDN 單檔互動式 HTML 看板（KPI 卡片、篩選器、排序表、內聯 SVG 圖表與查詢溯源） |
| `bi_validate_bundle` | R0 本地唯讀 | 稽核產出 HTML 體積（預設 `< 5 MB`）、零外鏈/零 CDN 與內聯腳本完整性 |

## 快速安裝

環境需求：DSH `>=0.4.0-rc.1 <0.5.0-0`，Node.js `^24.22.3 || >=26.13.1`。

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## 配置說明

本外掛採用零配置設計，開箱即用，無須填寫任何設定項、API 金鑰或遠端服務端點。

## 安全與資料邊界

- **執行隔離等級**：`Plugin Local-Only` —— 零外部網路請求、零外部 CDN 資源且執行嚴格 HTML 跳脫，所有資料與產出僅留存於本地。
- **端到端資料邊界**：`Egress: Unknown (Host-Managed)` —— 模型推論與宿主上下文傳輸由 DSH 宿主環境統一控管。
- **規模建議**：若面對數百萬列級大型資料表，建議先透過 `dsh-sqlbox` 進行預聚合後再交由本外掛繪製看板。

## 更多文件與授權

- 中文市場說明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英文市場說明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 截圖分鏡計畫：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 開源授權：[LICENSE](LICENSE)
