<div align="center">

# dsh-bi-canvas

**Agregación local multitabla y paneles BI interactivos en un solo archivo HTML sin CDN para DSH 0.4.x**

DSH 0.4.x · v0.1.3 · Plugin Local-Only · Cero Configuración

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · **Español** · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas` (Cordis ID: `perrylink-bi-canvas`) carga múltiples tablas locales CSV/JSON, ejecuta filtros deterministas, agrupaciones, agregaciones y uniones básicas, genera paneles BI interactivos en un único archivo HTML sin CDN (con tarjetas KPI, filtros, tablas ordenables, gráficos SVG integrados y procedencia de consultas plegable) y audita el paquete resultante.

## Capacidades Principales

- **Perfilado local multitabla**: Carga varias tablas CSV/JSON locales e inspecciona tipos de columna y conteo de filas.
- **Agregaciones deterministas y uniones**: Ejecuta filtros `where`, `groupBy`, funciones `sum/avg/count/min/max` y joins básicos localmente.
- **Paneles HTML interactivos sin CDN**: Genera un único archivo HTML offline con KPI, filtros, tablas ordenables, gráficos SVG en línea y trazabilidad de consulta.
- **Auditoría de paquete integrada**: Verifica el tamaño del HTML (por defecto `< 5 MB`), ausencia total de URL/CDN externas e integridad de scripts integrados.

## Herramientas

| Herramienta | Nivel de riesgo | Descripción |
| --- | --- | --- |
| `bi_load_tables` | R0 Solo lectura local | Carga múltiples tablas locales CSV/JSON y perfila tipos de columnas y número de filas |
| `bi_aggregate_query` | R0 Solo lectura local | Ejecuta filtros deterministas (`where`), agrupaciones (`groupBy`), agregaciones (sum/avg/count/min/max) y joins básicos |
| `bi_render_dashboard` | R1 Escritura local | Renderiza un panel HTML interactivo sin CDN en un solo archivo con KPI, filtros, tablas ordenables, SVG y trazabilidad |
| `bi_validate_bundle` | R0 Solo lectura local | Audita el tamaño del archivo HTML (por defecto `< 5 MB`), cero URL/CDN externas e integridad de scripts integrados |

## Instalación Rápida

Requisitos: DSH `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`.

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## Configuración

Este plugin funciona sin configuración adicional. No requiere claves de configuración, tokens de API ni endpoints remotos.

## Seguridad y Límites de Datos

- **Aislamiento de ejecución**: `Plugin Local-Only` — cero llamadas externas o CDN y escape estricto de HTML; datos y salidas permanecen en local.
- **Límite de datos de extremo a extremo**: `Egress: Unknown (Host-Managed)` — la inferencia del modelo y la salida de contexto dependen del host DSH.
- **Recomendación de escala**: Para tablas con millones de filas, preagregue los datos con `dsh-sqlbox` antes de generar el panel.

## Documentación y Licencia

- Ficha de mercado (ZH): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Ficha de mercado (EN): [docs/MARKET-en.md](docs/MARKET-en.md)
- Guion de capturas: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: [LICENSE](LICENSE)
