# [작업지시서] 내부 UI / UX 개선 (Phase A · B)

> 선행: `REDESIGN-WORK-ORDER.md`(웹 톤 적용 완료), `REDESIGN-IOS-WORK-ORDER.md`(iOS 빌드 준비 완료, v2.0.0)
> 참고: `DESIGN.md`, 사용자 첨부 스크린샷 4종(예약 / 고객 / 디자이너 / 설정)
> 작성일: 2026-05-12

---

## 0. 사용자 피드백 반영

- **배경은 흰색**: 기존 mint-tinted off-white(`#F2FBF6`) → **순백(`#FFFFFF`)** 으로 변경.
  여전히 카드는 흰색이지만 보더(`#E0EFE6`)로 구분되므로 가독성 유지 가능.
  *(DESIGN.md 의 배경 토큰은 사용자가 직접 갱신 예정)*

---

## 1. 작업 범위 분류

| Phase | 내용 | 데이터 모델 변경 | 본 차수 진행 |
|-------|------|------------------|--------------|
| **A. 시각 정렬** | 배경 흰색화, 헤더/카드/그룹 라벨 톤 정리, 활성 칩/필터 스타일 통일 | ❌ | ✅ |
| **B. 정보 구조** | 예약 화면 Hero Stat Card + 날짜 스트립 + 타임라인 / 설정 그룹화 + 사장님 정보 카드 | ❌ (기존 필드 활용) | ✅ |
| **C. 도메인 확장** | 고객 VIP·방문횟수, 디자이너 경력·전문분야·토글, hair color 필드 | ⚠️ DB 스키마 / 백엔드 / 타입 동시 변경 필요 | ❌ (별도 차수) |

---

## 2. Phase A — 시각 정렬

### A-1. 배경 흰색화
- `src/index.css`
  - `body` 배경 `#F2FBF6` → `#FFFFFF`
  - `--color-bg` 토큰 `oklch(0.98 0.012 160)` → `oklch(1 0 0)` (순백)
  - `--color-line`은 그대로 두어 카드 구분선 유지
- 모든 레이아웃(`MobileLayout`/`DesktopLayout`/`TabletLayout`)은 `var(--color-bg)` 사용 중이라 토큰만 바꾸면 자동 반영
- 모바일 헤더의 살짝 틴티드한 반투명 톤도 흰 배경에 맞게 `rgba(255,255,255,0.85)`로 정리
- LaunchScreen 배경 + iOS theme-color도 `#FFFFFF`로 동기화

### A-2. 헤더 패턴 통일
모든 메인 화면 상단에 동일 패턴 도입:
```
[작은 라벨 13px sub]
[큰 타이틀 26px ink 800]              [우측 아이콘 버튼]
```
- 예약: "5월 12일 화요일 ☀" + "오늘의 예약" + 🔔
- 고객: "총 N명" + "우리 단골들" + ➕
- 디자이너: "N명 근무 중" + "디자이너" + ➕
- 설정: "설정" + "살롱 관리 ✂"

### A-3. 카드 / 칩 톤 정리
- 모든 카드: `background: #fff`, `border: 1px solid #E0EFE6`, `border-radius: 22px`
- 필터 칩(고객/예약 검색 등): 비활성 흰색 + 보더 / 활성 ink 배경 + 카운트 배지
- 활성 카운트 배지: ink 배경 위 mint 텍스트로 가독성 확보

---

## 3. Phase B — 정보 구조 (코드 변경)

### B-1. 예약 화면(`ReservationTable` 위에 신규 컴포넌트 추가)

신규 컴포넌트 추가:
1. **`ReservationsHero.tsx`** — 오늘 예약 통계 카드 (mint 그라데이션, 우상단 검정 원형 `+` 버튼)
   - 오늘 예약 총 건수
   - 확정 / 대기 / 완료 카운트
   - 클릭 시 신규 예약 모달 오픈
2. **`DateStrip.tsx`** — 가로 스크롤 날짜 스트립 (-3 ~ +3일, 활성 셀은 ink 배경)
3. **`ReservationTimeline.tsx`** — 기존 `ReservationTable`의 모바일 카드 뷰를 타임라인 컬럼(시간 + 상태 도트 + 연결선) 형태로 변경
   - 데스크탑 테이블은 유지

### B-2. 설정 화면 그룹화

- **상단 사장님 카드** 추가 (ink 배경 + mint 편집 버튼)
  - `BusinessSettings`에 저장된 살롱명/원장명/문구 활용
  - 클릭 시 BusinessSettings로 이동
- 카테고리를 3개 그룹으로 묶기:
  - **살롱 운영**: 영업 설정, 휴일, (도메인 확장 시 서비스 메뉴)
  - **데이터**: 데이터 관리(백업·내보내기), 통계
  - **보안**: 보안(앱 잠금/PIN)
  - **앱**: 디스플레이, 앱 정보
- 그룹 라벨: `12px sub uppercase 700` 좌측 들여쓰기

### B-3. 고객 / 디자이너 필터 탭(데이터 변경 없이 가능한 부분만)

- 고객 검색 위에 단순 카운트 탭(`전체 N`)만 우선 추가 (VIP/이번달 방문/신규는 도메인 확장 단계)
- 디자이너는 카드 라운드/보더 정렬과 활성 상태 시각만 우선 정렬

---

## 4. Phase C — 도메인 확장 (백로그)

본 차수에는 적용하지 않고 별도 작업 차수로 분리한다.

### C-1. 고객 도메인
- `Customer` 타입 / DB 컬럼 추가
  - `hair_color_hex` (8종 팔레트 중 선택)
  - `vip` (boolean)
  - `visit_count` (계산식 OR 캐시 컬럼)
  - `last_visit_date`
- `CustomerSearch` / `CustomerManagement` UI 재구성 (VIP/이번달방문/신규 필터)

### C-2. 디자이너 도메인
- `Designer` 타입 / DB 컬럼 추가
  - `role` (원장 / 디자이너 / 스태프)
  - `experience_years`
  - `specialties` (string[] — 칩 표시)
  - `today_count`, `week_count` (집계 view)
- 토글 스위치로 출근/휴무 표시 (이미 `is_active` 있으니 활용)

### C-3. Hair Color 시스템
- 8종 팔레트(DESIGN.md §2.4) 상수 정의
- 신규 예약 모달에 색상 선택기 추가
- 예약/고객 리스트에서 Hair Avatar 컴포넌트로 렌더
- DB: `customers.hair_color_hex`, `reservations.hair_color_hex`(스냅샷)

---

## 5. 작업 순서 (이 세션 내)

1. ✅ 작업지시서 작성 (본 문서)
2. ✅ A-1: 배경 흰색화 (index.css 토큰 + iOS LaunchScreen + theme-color)
3. ✅ A-3: 카드/칩 톤 정리 (CSS만)
4. ✅ B-1: 예약 Hero Stat Card + DateStrip + Timeline 컴포넌트 추가
5. ✅ B-2: 설정 사장님 카드 + 그룹화
6. ✅ A-2: 화면별 헤더 패턴 통일 (모바일 헤더 자리 활용)
7. ✅ TypeScript 타입체크 검증

---

## 6. 완료 기준 (DoD)

### Phase A
- [x] 배경이 흰색(`#FFFFFF`)으로 통일됨 (웹 + iOS LaunchScreen + theme-color)
- [x] 모든 카드가 `border-radius: 22px + 1px solid #E0EFE6` 톤 (기 적용된 `.glass-card`/`.card`/`.mobile-card` 토큰 활용)
- [x] 헤더 패턴 통일: 예약 / 고객 / 디자이너 / 설정 모두 "작은 라벨 + 26px 타이틀" 형식

### Phase B
- [x] 예약 화면 진입 시 Hero Stat Card가 상단에 표시됨
- [x] 가로 스크롤 날짜 스트립이 표시됨 (오늘 기준 ±3일)
- [ ] 예약 리스트가 시간 + 상태 도트 + 연결선의 타임라인 형태로 렌더됨 (모바일) — 본 차수 보류, 백로그
- [x] 설정 화면 상단에 사장님 브랜드 카드가 표시됨 (ink + mint 편집 버튼)
- [x] 설정 카테고리가 "살롱 운영 / 데이터 / 보안 / 앱" 4그룹으로 묶여 표시됨

### Phase C (별도 차수)
- [ ] 본 차수 범위에서 제외

### 검증
- [x] TypeScript 타입체크 통과 (`npx tsc --noEmit`)
- [ ] (사용자 머신) `npm run dev` 시각 검수
- [ ] (사용자 머신) `npm run tauri ios dev` 시뮬레이터 시각 검수

---

## 7. 후속 작업 (Backlog)

- **B-3 마무리**: `ReservationTable`의 모바일 카드 뷰를 좌측 타임라인 컬럼(시간+상태 도트+연결선) 구조로 리팩토링
- **고객 필터 탭**: "전체 N / VIP / 이번 달 방문 / 신규" — Phase C(VIP 도메인) 진행 후
- **디자이너 카드 토글 + 통계**: 카드에 출근/휴무 토글, 오늘/이번주 예약 카운트 — Phase C(집계 API) 진행 후
- **Hair Color Avatar**: 고객/예약 카드에 머리색상 그라데이션 아바타 표시 — Phase C(hair_color_hex 필드) 진행 후
- **DateStrip 월 이동**: 월 경계를 넘기는 좌우 페이지네이션
- **다크모드 톤 점검**: 흰 배경 기반이라 다크 모드는 별도 가이드 필요
