<div align="center">

# dsh-bi-canvas

**DSH 0.4.x용 로컬 다중 테이블 집계 및 제로 CDN 단일 파일 인터랙티브 BI 대시보드 플러그인**

DSH 0.4.x · v0.1.2 · Plugin Local-Only · 제로 설정

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-bi-canvas`(Cordis ID: `perrylink-bi-canvas`)는 여러 로컬 CSV/JSON 테이블을 불러와 결정론적 필터링·그룹화·집계 및 기본 조인을 수행하고, 외부 CDN이 전혀 없는 단일 파일 인터랙티브 HTML 대시보드(KPI 카드, 필터, 정렬 가능 테이블, 인라인 SVG 차트, 접이식 쿼리 출처 포함)를 생성·감사하는 플러그인입니다.

## 주요 기능

- **다중 로컬 테이블 프로파일링**: 여러 CSV/JSON 테이블을 로드해 컬럼 타입과 행 수를 자동으로 파악합니다.
- **결정론적 집계 및 기본 조인**: `where` 필터, `groupBy`, `sum/avg/count/min/max` 집계와 기본 조인을 로컬에서 실행합니다.
- **제로 CDN 단일 파일 HTML 대시보드**: 오프라인에서 바로 열리는 KPI 카드, 필터, 정렬 테이블, 인라인 SVG 차트, 쿼리 출처 포함 HTML을 생성합니다.
- **출력 번들 무결성 감사**: HTML 크기(기본 `< 5 MB`), 외부 URL/CDN 미사용 및 인라인 스크립트 무결성을 검증합니다.

## 도구 목록

| 도구 이름 | 위험 등급 | 설명 |
| --- | --- | --- |
| `bi_load_tables` | R0 로컬 읽기 전용 | 여러 로컬 CSV/JSON 테이블을 로드하고 컬럼 타입 및 행 수를 프로파일링합니다 |
| `bi_aggregate_query` | R0 로컬 읽기 전용 | 결정론적 필터(`where`), 그룹화(`groupBy`), 집계(sum/avg/count/min/max) 및 기본 조인을 실행합니다 |
| `bi_render_dashboard` | R1 로컬 쓰기 | KPI 카드, 필터, 정렬 테이블, 인라인 SVG 차트, 쿼리 출처가 포함된 제로 CDN 단일 HTML 대시보드를 생성합니다 |
| `bi_validate_bundle` | R0 로컬 읽기 전용 | 생성된 HTML 번들 크기(기본 `< 5 MB`), 외부 URL/CDN 부재 및 인라인 스크립트 무결성을 감사합니다 |

## 빠른 설치

요구 사항: DSH `>=0.4.0-rc.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1`.

```bash
dsh plugin --profile <name> add dsh-bi-canvas
```

## 설정

이 플러그인은 제로 설정 방식으로 즉시 사용할 수 있으며 별도의 설정 키, API 토큰 또는 원격 엔드포인트가 필요하지 않습니다.

## 보안 및 데이터 경계

- **실행 격리**: `Plugin Local-Only` — 외부 네트워크/CDN 호출이 없고 엄격한 HTML 이스케이프를 적용하며 모든 데이터와 결과물은 로컬에 유지됩니다.
- **종단 간 데이터 경계**: `Egress: Unknown (Host-Managed)` — 모델 추론 및 호스트 컨텍스트 전송 경계는 DSH 호스트 런타임이 관리합니다.
- **대용량 데이터 안내**: 수백만 행 규모의 테이블은 `dsh-sqlbox`로 사전 집계한 뒤 본 플러그인으로 대시보드를 렌더링하는 것을 권장합니다.

## 문서 및 라이선스

- 마켓 소개(중국어): [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 마켓 소개(영어): [docs/MARKET-en.md](docs/MARKET-en.md)
- 스크린샷 스토리보드: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 라이선스: [LICENSE](LICENSE)
