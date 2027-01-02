<div align="center">

# dsh-bi-canvas

**Agregação local multitabela e dashboards BI interativos em arquivo HTML único sem CDN para DSH 0.4.x**

DSH 0.4.x · v0.1.3 · Plugin Local-Only · Zero Configuração

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · **Português** · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas` (Cordis ID: `perrylink-bi-canvas`) carrega múltiplas tabelas locais CSV/JSON, executa filtros determinísticos, agrupamentos, agregações e junções básicas, renderiza dashboards BI interativos em um único arquivo HTML sem CDN (com cartões KPI, filtros, tabelas ordenáveis, gráficos SVG inline e proveniência de consulta recolhível) e audita o pacote gerado.

## Principais Recursos

- **Perfilamento local multitabela**: Carrega múltiplas tabelas CSV/JSON locais e analisa tipos de coluna e contagem de linhas.
- **Agregações determinísticas e joins**: Executa filtros `where`, `groupBy`, `sum/avg/count/min/max` e junções básicas localmente.
- **Dashboards HTML interativos sem CDN**: Gera um único arquivo HTML offline com KPIs, filtros, tabelas ordenáveis, gráficos SVG inline e proveniência de consulta.
- **Auditoria de pacote embutida**: Verifica o tamanho do HTML (padrão `< 5 MB`), zero URLs/CDNs externas e integridade dos scripts inline.

## Ferramentas

| Ferramenta | Nível de risco | Descrição |
| --- | --- | --- |
| `bi_load_tables` | R0 Somente leitura local | Carrega múltiplas tabelas locais CSV/JSON e analisa tipos de colunas e número de linhas |
| `bi_aggregate_query` | R0 Somente leitura local | Executa filtros determinísticos (`where`), agrupamentos (`groupBy`), agregações (sum/avg/count/min/max) e joins básicos |
| `bi_render_dashboard` | R1 Gravação local | Renderiza um dashboard HTML interativo sem CDN em arquivo único com KPIs, filtros, tabelas ordenáveis, SVG e proveniência |
| `bi_validate_bundle` | R0 Somente leitura local | Audita o tamanho do pacote HTML (padrão `< 5 MB`), zero URLs/CDNs externas e integridade de scripts inline |

## Instalação Rápida

Requisitos: DSH `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`.

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## Configuração

Este plugin é de configuração zero e funciona imediatamente após a instalação, sem exigir chaves de configuração, tokens de API ou endpoints remotos.

## Segurança e Limites de Dados

- **Isolamento de execução**: `Plugin Local-Only` — zero chamadas externas ou CDN e escape rigoroso de HTML; todos os dados e arquivos permanecem locais.
- **Limite de dados ponta a ponta**: `Egress: Unknown (Host-Managed)` — a inferência do modelo e o tráfego de contexto são gerenciados pelo host DSH.
- **Orientação de escala**: Para tabelas com milhões de linhas, faça a pré-agregação via `dsh-sqlbox` antes de renderizar o dashboard.

## Documentação e Licença

- Ficha de mercado (ZH): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Ficha de mercado (EN): [docs/MARKET-en.md](docs/MARKET-en.md)
- Roteiro de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licença: [LICENSE](LICENSE)
