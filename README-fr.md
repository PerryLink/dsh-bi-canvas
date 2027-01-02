<div align="center">

# dsh-bi-canvas

**Agrégation locale multi-tables et tableaux de bord BI interactifs HTML mono-fichier sans CDN pour DSH 0.4.x**

DSH 0.4.x · v0.1.3 · Plugin Local-Only · Zéro Configuration

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · **Français** · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas` (Cordis ID : `perrylink-bi-canvas`) charge plusieurs tables locales CSV/JSON, exécute des filtrages déterministes, regroupements, agrégations et jointures simples, génère un tableau de bord BI interactif dans un seul fichier HTML sans CDN (cartes KPI, filtres, tableaux triables, graphiques SVG intégrés et provenance repliable des requêtes) et audite le bundle produit.

## Fonctionnalités Clés

- **Profilage local multi-tables** : Charge plusieurs tables CSV/JSON locales et identifie les types de colonnes et le nombre de lignes.
- **Agrégations déterministes et jointures** : Exécute `where`, `groupBy`, `sum/avg/count/min/max` et des jointures de base en local.
- **Tableaux de bord HTML interactifs sans CDN** : Produit un fichier HTML autonome hors ligne avec cartes KPI, filtres, tableaux triables, SVG intégrés et traçabilité.
- **Audit intégré du bundle** : Vérifie la taille du fichier HTML (par défaut `< 5 Mo`), l'absence totale d'URL/CDN externe et l'intégrité des scripts intégrés.

## Outils

| Outil | Niveau de risque | Description |
| --- | --- | --- |
| `bi_load_tables` | R0 Lecture locale | Charge plusieurs tables locales CSV/JSON et profile les types de colonnes ainsi que le nombre de lignes |
| `bi_aggregate_query` | R0 Lecture locale | Exécute des filtres déterministes (`where`), regroupements (`groupBy`), agrégations (sum/avg/count/min/max) et jointures simples |
| `bi_render_dashboard` | R1 Écriture locale | Génère un tableau de bord HTML interactif mono-fichier sans CDN avec KPI, filtres, tableaux triables, SVG et provenance |
| `bi_validate_bundle` | R0 Lecture locale | Audite la taille du bundle HTML (par défaut `< 5 Mo`), zéro URL/CDN externe et l'intégrité des scripts intégrés |

## Installation Rapide

Prérequis : DSH `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`.

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## Configuration

Ce plugin fonctionne sans aucune configuration. Aucune clé de paramètre, aucun jeton API ni point de terminaison distant n'est requis.

## Sécurité et Limites de Données

- **Isolation d'exécution** : `Plugin Local-Only` — zéro appel réseau ou CDN externe, échappement HTML strict et stockage strictement local.
- **Limite de données de bout en bout** : `Egress: Unknown (Host-Managed)` — l'inférence du modèle et la sortie du contexte dépendent de l'hôte DSH.
- **Volumétrie** : Pour les tables de plusieurs millions de lignes, pré-agrégez d'abord les données via `dsh-sqlbox` avant le rendu du tableau de bord.

## Documentation et Licence

- Fiche marché (ZH) : [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Fiche marché (EN) : [docs/MARKET-en.md](docs/MARKET-en.md)
- Storyboard des captures : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : [LICENSE](LICENSE)
