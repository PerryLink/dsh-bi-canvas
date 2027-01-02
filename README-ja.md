<div align="center">

# dsh-bi-canvas

**DSH 0.4.x 向けのローカル複数テーブル集計・ゼロ CDN 単一ファイル対話型 BI ダッシュボードプラグイン**

DSH 0.4.x · v0.1.2 · Plugin Local-Only · ゼロ設定

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · **日本語** · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas`（Cordis ID: `perrylink-bi-canvas`）は、ローカルの複数 CSV/JSON テーブルを読み込み、決定論的なフィルタ・グループ化・集計・基本結合を実行して、外部 CDN ゼロの単一ファイル対話型 HTML ダッシュボード（KPI カード、フィルタ、ソート可能テーブル、インライン SVG チャート、折りたたみ式クエリ来歴付き）を生成・検証するプラグインです。

## 主な機能

- **複数ローカルテーブルのプロファイリング**：複数の CSV/JSON ファイルを読み込み、列の型と行数を自動把握します。
- **決定論的集計と基本結合**：`where` フィルタ、`groupBy`、`sum/avg/count/min/max` 集計および基本結合をローカルで再現性高く実行します。
- **ゼロ CDN 単一ファイル HTML ダッシュボード**：オフラインで動作する KPI カード、フィルタ、ソート表、インライン SVG チャート、クエリ来歴付きの HTML を出力します。
- **出力バンドル監査**：HTML ファイルサイズ（既定 `< 5 MB`）、外部 URL/CDN 不使用、インラインスクリプト整合性を検証します。

## ツール一覧

| ツール名 | リスクレベル | 説明 |
| --- | --- | --- |
| `bi_load_tables` | R0 ローカル読取専用 | 複数のローカル CSV/JSON テーブルを読み込み、列型と行数をプロファイルします |
| `bi_aggregate_query` | R0 ローカル読取専用 | 決定論的フィルタ（`where`）、グループ化（`groupBy`）、集計（sum/avg/count/min/max）と基本結合を実行します |
| `bi_render_dashboard` | R1 ローカル書込 | ゼロ CDN の単一ファイル対話型 HTML ダッシュボード（KPI・フィルタ・ソート表・SVG・来歴）を生成します |
| `bi_validate_bundle` | R0 ローカル読取専用 | 生成 HTML のサイズ（既定 `< 5 MB`）、外部 URL/CDN ゼロ、インラインスクリプト整合性を監査します |

## クイックインストール

動作要件：DSH `>=0.4.0-rc.1 <0.5.0-0`、Node.js `^24.22.3 || >=26.13.1`。

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## 設定

本プラグインはゼロ設定でそのまま利用できます。追加の設定項目、API キー、外部エンドポイントは不要です。

## セキュリティとデータ境界

- **実行分離**：`Plugin Local-Only` —— 外部通信・外部 CDN ゼロ、厳格な HTML エスケープを適用し、データと出力はすべてローカルに留まります。
- **エンドツーエンド境界**：`Egress: Unknown (Host-Managed)` —— モデル推論やホストコンテキストの外部送信は DSH ホスト環境が管理します。
- **データ規模の目安**：数百万行規模のテーブルは、事前に `dsh-sqlbox` で事前集計してから本プラグインで描画することを推奨します。

## ドキュメントとライセンス

- マーケット説明（中国語）：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- マーケット説明（英語）：[docs/MARKET-en.md](docs/MARKET-en.md)
- スクリーンショット計画：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：[LICENSE](LICENSE)
