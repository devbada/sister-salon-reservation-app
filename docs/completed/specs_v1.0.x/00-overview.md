# ✅ 완료된 작업 SPEC 인덱스 (v1.0.x 출시 기능)

> **이 폴더는 출시 완료된 기능의 SPEC 보존 공간입니다 (v1.0.x).**
> 차기 작업 계획은 [../../phases/00-overview.md](../../phases/00-overview.md)를 참조하세요.

## 출시 정보

| 항목 | 내용 |
|------|------|
| **앱 이름** | 언니들의 미용실 |
| **App Store** | [iOS 앱 페이지](https://apps.apple.com/kr/app/id6758295623) |
| **현재 버전** | v1.0.1 |
| **출시일** | 2026-02-04 |
| **타입** | 크로스 플랫폼 (iOS / Android / macOS / Windows / Linux) |
| **프레임워크** | Tauri 2.0 + React 19 + TypeScript |

> ※ 데스크탑 플랫폼(macOS/Windows/Linux) 지원은 [phases/phase-0-foundation.md](../phases/phase-0-foundation.md)에서 정리 예정.

## 완료된 SPEC 목록

| # | 문서 | 핵심 내용 | 완료일 |
|---|------|----------|--------|
| 01 | [프로젝트 초기화](./01-project-setup.md) | Tauri 2.0 + React 19 + Vite + Tailwind 셋업 | 2026-01-21 |
| 02 | [데이터베이스](./02-database.md) | SQLite 스키마 (7개 테이블), rusqlite 통합 | 2026-01-21 |
| 03 | [핵심 기능](./03-core-features.md) | 예약/디자이너/영업시간 CRUD | 2026-01-21 |
| 04 | [반응형 UI](./04-responsive-ui.md) | Mobile/Tablet/Desktop 적응형 레이아웃 | 2026-01-22 |
| 05 | [통계 대시보드](./05-statistics.md) | Recharts 기반 통계, 기간별 필터 | 2026-01 |
| 06 | [내보내기/백업](./06-export-backup.md) | Excel 내보내기, iCloud 백업 | 2026-01 |
| 07 | [앱 잠금](./07-app-lock.md) | PIN + 생체인증 (Face ID/Touch ID/지문) | 2026-01 |
| 08 | [빌드/배포](./08-build-deploy.md) | iOS App Store 출시 포함 멀티 플랫폼 빌드 | 2026-02-04 |
| 09 | [고객 관리](./09-customer-management.md) | 고객 CRUD, 검색/자동완성, 예약 폼 통합 | 2026-01-29 |
| 10 | [UX 네비게이션](./10-ux-navigation.md) | 사이드바/바텀탭/스와이프 등 네비게이션 | 2026-01-26 |
| 11 | [iOS 모달 UX](./11-ios-modal-ux.md) | iOS 특화 모달 동작 | 2026-01-27 |
| 12 | [예약 시 신규 고객 자동 등록](./12-new-customer-on-reservation.md) | debounce 검색 + 자동 등록 흐름 | 2026-01-29 |

## 완료된 Phase 체크리스트

### Phase 1: 프로젝트 초기화 ✅ (2026-01-21)
- [x] Tauri 2.0 프로젝트 생성
- [x] React + TypeScript + Vite 설정
- [x] Tailwind CSS v4 설정
- [x] iOS / Android 타겟 초기화
- [x] 폴더 구조 생성

### Phase 2: 데이터베이스 ✅ (2026-01-21)
- [x] SQLite 스키마 정의 (7개 테이블)
- [x] rusqlite 설정
- [x] 마이그레이션 자동 실행
- [x] CRUD 커맨드 구현

### Phase 3: 핵심 기능 ✅ (2026-01-21)
- [x] 예약 관리 (CRUD + 상태)
- [x] 디자이너 관리
- [x] 영업시간 관리
- [x] 기존 컴포넌트 마이그레이션

### Phase 4: 반응형 UI ✅ (2026-01-22)
- [x] 브레이크포인트 설정
- [x] 레이아웃 컴포넌트 (Mobile/Tablet/Desktop)
- [x] 적응형 네비게이션
- [x] useDeviceType 훅
- [x] Safe Area 처리 (iOS/Android)

### Phase 4.5: UX 개선 ✅ (2026-01-29)
- [x] 예약 관리 개선 (삭제/상태/검증)
- [x] 고객 관리 개선 (debounce 검색, 자동 등록)
- [x] 앱 브랜딩 (이름 변경, Copyright)
- [x] 앱 정보 페이지 (개인정보처리방침, 약관, 문의)
- [x] iOS PIN 잠금 흰색 화면 버그 수정

### Phase 5: 통계 대시보드 ✅
- [x] 통계 계산 로직
- [x] 차트 컴포넌트 (Recharts)
- [x] 기간별 필터링

### Phase 6: 내보내기 & 백업 ✅
- [x] Excel 내보내기 (rust_xlsxwriter)
- [x] iCloud 백업 (iOS/macOS)
- [x] 자동 백업 스케줄러
- [x] 백업 복원

### Phase 7: 앱 잠금 ✅
- [x] PIN 설정/해제
- [x] Face ID / Touch ID (iOS)
- [x] 지문인식 (Android)
- [x] 자동 잠금 타이머

### Phase 8: 빌드 & 배포 ✅ (2026-02-04)
- [x] iOS 빌드 및 TestFlight 배포
- [x] **iOS App Store 출시** (v1.0.0)

## 기술 스택 (출시 시점)

### Frontend
| 기술 | 버전 | 용도 |
|------|------|------|
| React | 19.x | UI 프레임워크 |
| TypeScript | 5.x | 타입 시스템 |
| Vite | 7.x | 빌드 도구 |
| Tailwind CSS | 4.x | 스타일링 |
| Recharts | 3.x | 차트 |
| date-fns | 4.x | 날짜 처리 |

### Backend (Tauri)
| 기술 | 버전 | 용도 |
|------|------|------|
| Tauri | 2.x | 앱 프레임워크 |
| Rust | 1.75+ | 백엔드 로직 |
| rusqlite | 0.31.x | SQLite |
| rust_xlsxwriter | 0.79.x | Excel 생성 |
| keyring | 3.x | 보안 저장소 |
| bcrypt | 0.15.x | 해싱 |

## 차기 작업

v1.0.x 출시 이후의 모든 작업은 **차기 Phase 로드맵**으로 분리되어 있습니다.

→ [phases/00-overview.md](../../phases/00-overview.md)

| 차기 Phase | 핵심 목표 |
|-----------|----------|
| Phase 0 | 데이터 접근 추상화 + 플랫폼 축소 (iOS/Android만) |
| Phase 1 | 시술 차트 + 사진 아카이브(로컬) |
| Phase 2 | SNS 자동 변환 + 워터마크 |
| Phase 3 | Supabase + 동기화 + 인앱결제 |
| Phase 4 | 고객 주기 분석 + 리텐션 알림 |
| Phase 5+ | Web 빌드 + 부가 기능 |

## 참조 문서

- [docs/README.md](../../README.md) — 문서 전체 가이드
- [CLAUDE.md](../../../CLAUDE.md) — AI 어시스턴트 가이드
- [analysis-report.md](../../analysis-report.md) — 초기 프로젝트 분석
- [progress/changelog.md](../../progress/changelog.md) — 버전별 변경 이력

---

**문서 최초 작성**: 2026-01-21
**완료 인덱스 정리**: 2026-05-12
