# 언니들의 미용실 — 문서 가이드

이 폴더는 프로젝트의 모든 설계 / 계획 / 이력 문서를 보관합니다.

## 문서 구조 한눈에 보기

```
docs/
├── README.md                          # 이 파일 — 전체 문서 진입점
│
├── completed/                         # ✅ 완료된 작업 (출시 후 보존용)
│   └── specs_v1.0.x/                  # v1.0.x 출시 기능 SPEC (13개)
│       ├── 00-overview.md             # 출시 SPEC 인덱스
│       ├── 01-project-setup.md
│       ├── 02-database.md
│       ├── 03-core-features.md
│       ├── 04-responsive-ui.md
│       ├── 05-statistics.md
│       ├── 06-export-backup.md
│       ├── 07-app-lock.md
│       ├── 08-build-deploy.md
│       ├── 09-customer-management.md
│       ├── 10-ux-navigation.md
│       ├── 11-ios-modal-ux.md
│       └── 12-new-customer-on-reservation.md
│
├── phases/                            # 📋 앞으로 할 작업 (차기 Phase 로드맵)
│   ├── 00-overview.md                 # 전체 로드맵 + 의사결정 이력
│   ├── phase-0-foundation.md          # 데이터 접근 추상화 + 플랫폼 축소
│   ├── phase-1-treatment-chart.md     # 시술 차트 + 사진 아카이브
│   ├── phase-2-sns-marketing.md       # SNS 자동 변환 + 워터마크
│   ├── phase-3-monetization.md        # Supabase + 동기화 + 인앱결제
│   ├── phase-4-retention.md           # 주기 분석 + 알림
│   ├── phase-5-expansion.md           # Web 빌드 + 부가 기능
│   └── specs/                         # Phase별 상세 SPEC (작업 시 추가)
│       └── ...
│
├── progress/                          # 📊 진행 이력
│   └── changelog.md                   # 버전별 변경 이력
│
├── research/                          # 🔍 시장 조사 / 전략 리서치
│   └── market-sizing-2026-05.md       # 한국 미용실 시장 심층 조사
│
├── references/                        # 📚 외부 참조 자료
├── screenshots/                       # 🖼️ 앱 스크린샷
├── assets/                            # 🎨 이미지 / 리소스
│
├── analysis-report.md                 # 초기 프로젝트 분석 보고서 (2026-01)
├── index.html                         # GitHub Pages 랜딩
├── privacy.html                       # 개인정보처리방침
└── terms.html                         # 이용약관
```

## 어디부터 봐야 할까?

| 목적 | 진입 문서 |
|------|----------|
| 프로젝트 전체 그림 파악 | [../CLAUDE.md](../CLAUDE.md) |
| 차기 작업 로드맵 확인 | [phases/00-overview.md](./phases/00-overview.md) |
| 이미 출시된 기능 확인 | [completed/specs_v1.0.x/00-overview.md](./completed/specs_v1.0.x/00-overview.md) |
| 버전별 변경 이력 | [progress/changelog.md](./progress/changelog.md) |
| 한국 미용실 시장 규모 | [research/market-sizing-2026-05.md](./research/market-sizing-2026-05.md) |
| 초기 프로젝트 분석 | [analysis-report.md](./analysis-report.md) |

## 폴더 역할 — 핵심 구분

| 폴더 | 의미 | 변경 정책 |
|------|------|----------|
| `completed/specs_v1.0.x/` | 출시 완료된 v1.0.x 기능 SPEC | **변경 금지** (이력 보존) |
| `phases/*.md` | 차기 Phase 로드맵 (계획) | 진행에 따라 갱신 |
| `phases/specs/*.md` | Phase별 상세 구현 SPEC | 작업 착수 시 작성 |
| `progress/changelog.md` | 버전별 변경 이력 | 릴리스마다 갱신 |

## 명칭 충돌 주의

과거 v1.0.x SPEC의 "Phase 1-9"와 새 phases의 "Phase 0-5+"는 **서로 다른 개념**입니다.

| 구분 | 의미 |
|------|------|
| `completed/specs_v1.0.x/` 의 Phase 1-9 | v1.0.x를 만들기 위한 **개발 단계** (완료) |
| `phases/` 의 Phase 0-5+ | v1.0.x **이후의 차기 로드맵** |

혼선 방지를 위해 차기 작업은 항상 "로드맵 Phase N" 또는 "Phase N (phases)" 형태로 표기합니다.

## 문서 작성 규칙

- **새 기능 계획**: `phases/` 의 해당 Phase 문서에 작업 목록으로 추가
- **상세 구현 SPEC**: `phases/specs/` 아래 별도 파일로 작성
- **작업 완료 시**: 체크박스 갱신, 큰 마일스톤 완료 시 `completed/specs_vX.Y.z/` 로 묶어 보존
- **의사결정**: `phases/00-overview.md` 의 의사결정 이력에 일자와 함께 기록

---

**최종 정리**: 2026-05-12
