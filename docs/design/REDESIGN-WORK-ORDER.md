# [작업지시서] Playful Mint+Peach 리디자인 적용

> 대상 프로젝트: `언니들의 미용실` (Tauri + React 19 + Vite + Tailwind CSS v4)
> 기준 디자인: `docs/design/DESIGN.md`, `docs/design/mood-playful.jsx`
> 작성일: 2026-05-12

---

## 1. 작업 목표

기존 인디고/퍼플 + Glass-morphism 디자인 시스템을 **Playful Mint+Peach** 무드로 전환한다.

핵심 변경 포인트:

1. 색상 토큰을 민트(primary) + 피치(warning) + 라일락(info) + 로즈(danger) + 그레이(neutral) 5종 시맨틱 시스템으로 교체
2. Glass-morphism 표면을 **솔리드 + 1px 보더 + 큰 라운드** 톤으로 전환
3. 라운드 반경 상향 (12 → 14, 16 → 22, 20 → 24, 모달 상단 32)
4. 배경 그라데이션을 민트 틴티드 오프화이트(`#F2FBF6`)로 통일
5. 하단 탭바: 다크 캡슐 + 활성 탭은 가로 캡슐(민트 배경)로 변경

---

## 2. 현재 상태 진단

### 2.1 스택
- React 19 + TypeScript + Vite 7
- Tailwind CSS 4.1.18 (PostCSS, `@theme` v4 신문법)
- 디자인 토큰: `src/index.css` 단일 파일에 `@theme`, `@layer components`로 일원화
- 상태관리: React Context + Hooks
- 컴포넌트: layout / navigation / reservation / customer / designer / business-hours / statistics / settings / lock / onboarding / common

### 2.2 기존 디자인 시스템 강점
- 토큰화가 잘 되어 있어 **색상만 바꿔도 전 컴포넌트에 일관 적용** 가능
- `data-text-size`, `data-button-size`, `data-high-contrast` 접근성 옵션이 잘 분리됨
- `@layer components`로 의미론적 클래스(`.btn-primary`, `.badge-confirmed` 등) 운영 중

### 2.3 영향 범위 (단일 진실 공급원)
- **`src/index.css`** — 디자인 토큰의 단일 진실 공급원. 이 파일만 갱신해도 90% 적용된다.
- 일부 컴포넌트가 `text-red-600` 같이 하드코딩한 Tailwind 색상 유틸을 쓰는 곳은 별도로 손본다.

---

## 3. 작업 범위 (Phase)

### Phase 1. 디자인 토큰 교체 ✅ 최우선

대상: `src/index.css`의 `@theme` 블록

| 토큰 | 기존 (Indigo) | 변경 (Mint) |
|------|---------------|-------------|
| `--color-primary-500` | `oklch(0.55 0.22 264)` | `oklch(0.79 0.13 160)` (`#86D4B0`) |
| `--color-primary-600` | indigo-600 | mint-700 톤 |
| `--color-secondary-500` | purple | lilac (`#BFB0E8`) |
| `--color-accent-500` | rose-pink | peach (`#FFB199`) |
| `--color-warning` | amber | peach |
| `--color-info` | blue | lilac |
| `--color-error` | red | rose (`#F58FA8`) |
| `--gradient-primary` | indigo→purple | mint→soft-mint |
| `--gradient-background-light` | pink/violet/indigo | 단색 `#F2FBF6` 톤 |
| body bg | linear-gradient pink/violet | `#F2FBF6` |

### Phase 2. 컴포넌트 클래스 업데이트

대상: `src/index.css`의 `@layer components`

1. `.btn-primary` — 그라데이션 제거, **dark ink 배경(`#1F2D27`) + mint 텍스트** 조합으로 변경 (DESIGN.md §5.10 Primary CTA 규정)
2. `.btn-primary` shadow 색상도 mint 톤으로 갱신
3. `.glass-card` → 솔리드 배경 + `1px solid #E0EFE6` + `border-radius: 22px`로 톤 다운
4. `.bottom-tab-active` — 단순 색상 변경이 아닌 **민트 캡슐 배경 + ink 텍스트** 형태로 변경 (BottomTabs 컴포넌트 자체 수정 필요)
5. `.badge-*` 5종 — peach(pending) / mint(confirmed) / lilac(completed) / gray(cancelled) / rose(no-show)
6. `.input` 배경 → `#F2FBF6` (페이지 배경과 동일한 톤)
7. `.modal-content` border-radius → 모바일 `24px`, 데스크탑 `28px`, 그리고 바텀시트 스타일이 적용 가능하면 상단만 32px
8. `.nav-item-active` — 인디고→민트 그라데이션
9. `.logo-text` 그라데이션 → 민트 톤

### Phase 3. 핵심 컴포넌트 시각 정렬 (선택)

토큰 교체 후 디자인이 자연스럽게 옮겨가지만, 아래는 별도 조정 권장:

- `BottomTabs.tsx` — 활성 탭의 가로 캡슐 레이아웃 적용 (DESIGN.md §5.5)
- `ReservationTable.tsx` — 카드의 글래스 → 솔리드, 상태 칩 dot 추가
- `App.tsx` 로딩/락 화면 — 다크 그라데이션을 민트 톤 라이트 그라데이션으로 변경

### Phase 4. 검증

1. `npm run build` (또는 `vite build`)로 컴파일 오류 없는지 확인
2. 주요 화면 시각 확인 (예약 리스트 / 모달 / 설정 / 하단 탭)
3. 다크모드 토큰도 함께 점검 (`.dark`)
4. 접근성: 텍스트 대비 (mint 배경 위 ink 텍스트는 충분, 라이트 톤은 ink 사용)

---

## 4. 변경하지 않는 항목

- 컴포넌트 props / 구조 / 상태 로직
- 라우팅, 페이지 구성
- TypeScript 타입, API 레이어, Tauri 백엔드
- 접근성 옵션(text/button size, high contrast)
- 애니메이션 키프레임 (fadeIn/slideUp 등은 그대로 활용)

---

## 5. 작업 순서

1. ✅ 작업지시서 작성 (본 문서)
2. ✅ Phase 1: `index.css` `@theme` 색상 토큰 교체
3. ✅ Phase 2: `index.css` `@layer components` 핵심 클래스 톤 조정
4. ✅ Phase 3: `BottomTabs.tsx` 활성 탭 캡슐 적용 (시각 핵심)
5. ✅ Phase 3: `App.tsx` 배경/로딩 그라데이션 정리
6. ✅ Phase 4: 빌드 확인

---

## 6. 디자인 토큰 매핑 정리 (실제 적용값)

```css
/* Primary - Mint */
--color-primary-50:  oklch(0.97 0.02 160);   /* #ECFBF3 */
--color-primary-100: oklch(0.94 0.04 160);   /* #DBF3E6 mintBg */
--color-primary-200: oklch(0.88 0.07 160);
--color-primary-300: oklch(0.82 0.10 160);
--color-primary-400: oklch(0.79 0.13 160);   /* #86D4B0 mint */
--color-primary-500: oklch(0.74 0.13 160);   /* primary main */
--color-primary-600: oklch(0.55 0.12 160);   /* mintInk #1F6B47 */
--color-primary-700: oklch(0.45 0.10 160);
--color-primary-800: oklch(0.35 0.08 160);
--color-primary-900: oklch(0.25 0.06 160);

/* Secondary - Lilac */
--color-secondary-50:  oklch(0.96 0.02 290);
--color-secondary-100: oklch(0.93 0.04 290); /* #ECE5FB lilacBg */
--color-secondary-300: oklch(0.78 0.09 290);
--color-secondary-500: oklch(0.74 0.10 290); /* #BFB0E8 lilac */
--color-secondary-700: oklch(0.45 0.13 290); /* #5C4AA8 lilacInk */

/* Accent - Peach */
--color-accent-50:  oklch(0.96 0.03 40);
--color-accent-100: oklch(0.92 0.05 40);     /* #FFE2D6 peachBg */
--color-accent-300: oklch(0.83 0.10 40);
--color-accent-500: oklch(0.79 0.12 40);     /* #FFB199 peach */
--color-accent-700: oklch(0.50 0.16 35);     /* #A8401C peachInk */

/* Semantic - peach/mint/lilac/rose/gray 매핑 */
--color-success:        oklch(0.74 0.13 160); /* mint */
--color-success-light:  oklch(0.94 0.04 160); /* mintBg */
--color-warning:        oklch(0.79 0.12 40);  /* peach */
--color-warning-light:  oklch(0.92 0.05 40);  /* peachBg */
--color-error:          oklch(0.72 0.16 10);  /* rose */
--color-error-light:    oklch(0.93 0.05 10);  /* roseBg */
--color-info:           oklch(0.74 0.10 290); /* lilac */
--color-info-light:     oklch(0.93 0.04 290); /* lilacBg */

/* Ink / Background */
--color-ink:            oklch(0.25 0.02 160); /* #1F2D27 */
--color-bg:             oklch(0.98 0.01 160); /* #F2FBF6 */
--color-line:           oklch(0.93 0.02 160); /* #E0EFE6 */

/* Gradients */
--gradient-primary: linear-gradient(135deg, oklch(0.79 0.13 160), oklch(0.85 0.10 160));
--gradient-background-light: linear-gradient(135deg, #F2FBF6 0%, #ECFBF3 50%, #F2FBF6 100%);
```

---

## 7. 완료 기준 (DoD)

- [x] `src/index.css`의 모든 인디고/퍼플 OKLCH 값이 민트/피치/라일락/로즈로 교체됨
- [x] `body` 배경이 핑크 그라데이션 → 민트 틴티드 오프화이트(`#F2FBF6`)로 변경됨
- [x] `.btn-primary`가 dark-ink 배경 + mint 텍스트로 동작함
- [x] `.badge-*` 5종이 새 시맨틱 매핑(pending=peach/confirmed=mint/completed=lilac/cancelled=gray/no-show=rose)을 따름
- [x] 하단 탭 활성 상태가 mint 캡슐(가로 캡슐) 형태로 시각화됨
- [x] `MobileLayout` / `DesktopLayout` / `TabletLayout`의 핑크-퍼플-인디고 그라데이션 배경 제거
- [x] `App.tsx` 초기 로딩 화면의 다크 네이비 그라데이션 → mint-tinted off-white
- [x] `SettingsMain` 카테고리 아이콘 컬러를 Playful 시맨틱(violet/emerald/orange/rose)으로 정렬
- [x] TypeScript 타입체크 통과 (`tsc --noEmit`)
- [ ] (사용자 머신에서) `npm run build`로 최종 Vite 번들 확인
- [ ] (사용자 머신에서) `npm run dev`로 시각 확인
- [ ] 다크모드 토큰 시각 점검

---

## 8. 후속 작업 (Backlog)

본 차수에는 적용하지 않았으나 Playful 톤으로 후속 정렬이 필요한 영역:

1. `DateRangeFilter.tsx` — 활성 칩 색상 (현재 indigo)
2. `StatisticsDashboard.tsx` — 차트 컬러 팔레트 (현재 indigo/purple 다수)
3. `PinSetup.tsx` — PIN 입력 닷 컬러 (현재 indigo)
4. `LockSettings.tsx` / `BackupSettings.tsx` / `DataSettings.tsx` / `HolidayManagement.tsx` — 일부 강조 그라데이션
5. `DesignerSetupStep.tsx` / `BusinessHoursStep.tsx` / `CompletionStep.tsx` — 온보딩 시각 강조
6. `DisplaySettings.tsx` — 미리보기 스와치
7. ReservationTable의 mobile card 톤 — 솔리드 흰색 + 보더 톤 다운 검토
8. **신규 핵심 컴포넌트 도입**:
   - Hair Color Avatar (DESIGN.md §5.3) — 고객 모델에 hair color 필드 도입 시 추가
   - Hero Stat Card (DESIGN.md §5.6) — 예약 화면 상단에 오늘 통계 카드
