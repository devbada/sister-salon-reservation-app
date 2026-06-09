# 언니들의 미용실 — 디자인 시스템

> Mood C · Playful Mint+Peach
> 1인 살롱 운영자를 위한 예약 관리 앱. 친근하고 부드러운 파스텔 톤 + 둥근 카드 + 머리 색상으로 고객 식별.

---

## 1. 디자인 원칙

1. **컬러로 정보 전달** — 텍스트보다 색이 먼저 읽힌다. 머리 색상 아바타, 5단계 상태 칩, 컬러 배지로 한눈에 파악.
2. **둥글고 친근하게** — 모든 카드 `border-radius: 18–24px`, 칩은 `999px` (pill), 버튼도 라운드 처리.
3. **공간을 아낌없이** — 카드 간격 12–14px, 화면 좌우 패딩 20px. 답답하지 않게.
4. **위계는 굵기로** — 헤딩 800, 라벨 700, 본문 600/500. 사이즈 차이는 작게 유지.

---

## 2. 컬러 토큰

### 기본 (Neutral)
| 토큰 | HEX | 용도 |
|------|------|------|
| `--bg` | `#F2FBF6` | 앱 배경 |
| `--card` | `#FFFFFF` | 카드, 인풋 배경 |
| `--ink` | `#1F2D27` | 본문 텍스트, 강조 버튼 배경 |
| `--sub` | `#6E7D74` | 보조 텍스트 |
| `--line` | `#E0EFE6` | 구분선, 카드 보더 |

### 액센트 (Status Palette)
모든 액센트는 `*Bg` (배경 틴트) + `*Ink` (텍스트) + 베이스 컬러 3단으로 구성.

| 토큰 | Base | Bg | Ink | 매핑 상태 |
|------|------|------|------|------|
| `mint` | `#86D4B0` | `#DBF3E6` | `#1F6B47` | **확정** (Confirmed) · 주요 액센트 |
| `peach` | `#FFB199` | `#FFE2D6` | `#A8401C` | **대기중** (Pending) |
| `lilac` | `#BFB0E8` | `#ECE5FB` | `#5C4AA8` | **완료** (Completed) |
| `rose` | `#F58FA8` | `#FCDCE5` | `#A8254A` | **노쇼** (No-show) |
| `gray` | `#C0CCC6` | `#E8EFEB` | `#5C6B63` | **취소** (Cancelled) |

### 헤어 컬러 팔레트
고객 식별용. 8개 고정 옵션.

| 이름 | HEX |
|------|------|
| 내추럴 블랙 | `#1A1612` |
| 다크 브라운 | `#3D2418` |
| 카라멜 브라운 | `#8B5A2E` |
| 애쉬 블론드 | `#B8A788` |
| 로즈 골드 | `#C88878` |
| 레드 카퍼 | `#B04A2A` |
| 라벤더 | `#9883B8` |
| 민트 블루 | `#7BAFB0` |

**아바타 렌더링**:
```css
background: radial-gradient(circle at 35% 30%,
  color-mix(in oklab, {hex} 75%, white) 0%,
  {hex} 45%,
  color-mix(in oklab, {hex} 75%, black) 100%);
box-shadow:
  inset 0 -2px 4px rgba(0,0,0,0.18),
  0 0 0 2px #fff,
  0 0 0 3px {hex}33;
```
+ 좌상단에 흰색 블러 하이라이트 (`top:14% left:22% w:32% h:14%, rgba(255,255,255,0.55), blur:1.5px`)로 광택감.

---

## 3. 타이포그래피

- **Font family**: Pretendard (한글), 시스템 기본 fallback.
- **Letter-spacing**: 헤딩에 `-0.02 ~ -0.04em` (오목하게).

| 역할 | Size | Weight | letter-spacing |
|------|------|--------|----------------|
| 스크린 타이틀 (예: "오늘의 예약") | 26 | 800 | -0.03em |
| 모달 타이틀 | 24 | 800 | -0.03em |
| 히어로 숫자 (예약 건수) | 44 | 800 | -0.04em |
| 카드 이름 | 15 | 700 | -0.02em |
| 라벨 / 칩 | 11–13 | 700 | -0.01em |
| 본문 / 보조 | 12–13 | 500–600 | 0 |
| 메타 (날짜, 분 등) | 10–12 | 600 | 0 |

---

## 4. 컴포넌트

### 4.1 상태 칩 (`<Chip>`)
- Pill 형태 `border-radius: 999px`
- 패딩: `md = 6px 12px` / `sm = 4px 9px`
- 좌측 6×6 색상 도트 + 라벨 (한국어).
- 배경 `{status}Bg`, 텍스트 `{status}Ink`, 도트 `{status}` (base).

### 4.2 헤어 아바타 (`<Avatar>`)
- 원형. 사이즈 prop으로 조정 (기본 42).
- 머리 색상 → 위 그라데이션 공식 적용.
- **이니셜/이름 텍스트 표시 안 함** — 색 자체가 식별자.

### 4.3 예약 카드 (Timeline Entry)
- 좌측 50px 컬럼: 시간(13px/700) + 14×14 상태 도트(2.5px 흰 보더 + 상태색 ring) + 점선/실선 컨넥터.
- 우측 카드: `bg: white, radius: 22px, border: 1px solid line, padding: 14/16`.
- 카드 내부: 아바타(42) + 이름 + **헤어 컬러 칩** (둥근 8px 도트 + 컬러명, `bg: --bg, border: line, padding: 2/8`) + 서비스·분 메타.
- 메모가 있으면 하단에 peach 톤 노트 박스 (radius 12, padding 8/12).

### 4.4 히어로 통계 카드
- 그라데이션: `linear-gradient(135deg, #86D4B0 0%, #B5E5C9 100%)`.
- radius 24, padding 18.
- 우상단 장식 원 2개 (반투명 흰색).
- 우하단 + 버튼 (52×52, `ink` 배경, mint 아이콘).
- 좌측 텍스트: "오늘 예약" 라벨 + 숫자 44px + 확정/대기/완료 인라인 통계 (구분선 1px).

### 4.5 날짜 스트립
- 가로 스크롤, 7일 단위.
- 각 아이템 `min-w: 46, padding: 10/4, radius: 18`.
- 활성: `bg: ink, color: white, box-shadow: 0 6px 14px -4px ink/30%`, 하단 mint 5×5 도트.
- 비활성: `bg: white`.

### 4.6 하단 탭바
- Floating: `position: absolute, bottom: 18, left/right: 14, h: 70, radius: 32`.
- 배경 `ink`, 그림자 `0 12px 30px -8px ink/35%`.
- 4개 탭: 예약 / 고객 / 디자이너 / 설정.
- **활성 탭**: 가로 알약 (mint bg, ink text, padding 0/16, radius 25) — 아이콘+라벨 가로 배치.
- **비활성**: 세로 배치, 아이콘 + 작은 라벨, 색 `#A8B8AE`.

### 4.7 새 예약 모달 (Bottom Sheet)
- 배경 오버레이: `rgba(31,45,39,0.45)`.
- 시트: `bg: --bg, radius: 32px 32px 0 0, padding: 14/20/32`.
- 상단 핸들: 40×4 gray rounded bar.
- 헤더: 타이틀 24/800 + 닫기 버튼 (36px 원, white bg, line border).
- 폼 그룹은 white 카드(radius 22)로 묶음:
  - 고객 (이름 + 전화) + "기존 고객 찾기" 버튼 (mint 톤)
  - **머리 색상**: 컬러 토큰 conic-gradient 미니 휠 + 라벨 + 현재 선택 컬러명 → 8열 그리드 컬러 스워치 (선택 시 `2.5px ink border + mint ring`)
- 날짜/시간: 2열 그리드 카드.
- 서비스: 칩 그룹. 선택 칩 `bg: ink, color: mint`.
- 등록 버튼: `bg: ink, color: mint, h: 56, radius: 18, weight: 800`.

---

## 5. 아이콘
- Stroke 기반 인라인 SVG (lucide 스타일과 호환).
- `stroke-width: 1.6`(기본) / `2.0`(강조).
- 사이즈: 14 / 18 / 20 / 22 px.
- Stroke-linecap/linejoin: `round`.
- 컴포넌트 `<Icon name size stroke color />` 형태로 추상화. 사용 아이콘: calendar, plus, user, users, scissors, settings, clock, chevronRight/Left/Down, search, phone, x, check, sparkle, bell, note, filter, arrowRight/Down.

---

## 6. 인터랙션 / 상태

### 예약 상태 흐름
```
대기중 (pending) ──┬─→ 확정 (confirmed) ──┬─→ 완료 (completed)
                  │                       ├─→ 취소 (cancelled)
                  └─→ 취소 (cancelled)    └─→ 노쇼 (noshow)
```

### 트랜지션
- 탭 전환 / 활성 칩: `transition: all 0.25s`.
- 모달 등장: bottom sheet slide-up (구현 시 `transform: translateY()` + opacity).

---

## 7. 레이아웃 가이드

- 화면 좌우 패딩: **20px** (히어로 통계 카드도 20px 마진).
- 카드 간 세로 간격: **12px** (설정 리스트), **14px** (모달 내부 폼 그룹).
- 타임라인 카드 사이: 14px (카드 아래 `padding-bottom`로 처리, 컨넥터 라인 연속성 유지).
- Safe area: 상단 54px (status bar) / 하단 130px (탭바 + 여유) padding 확보.

---

## 8. 데이터 모델 (참고)

```ts
type ReservationStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'noshow';

interface HairColor {
  name: string;   // 표시명 (예: "다크 브라운")
  hex: string;    // 베이스 컬러
}

interface Reservation {
  id: number;
  time: string;          // 'HH:mm'
  duration: number;      // 분
  name: string;
  phone: string;
  service: string;       // 또는 string[]
  designer: string;
  status: ReservationStatus;
  hair: HairColor;       // ⭐ 머리 색상 (필수)
  note: string;
}

interface Customer {
  id: number;
  name: string;
  phone: string;
  hair: HairColor;       // ⭐ 고객별 기본 머리 색상
  visits: number;
  lastVisit?: string;    // ISO date
}
```

---

## 9. 파일 구조 (현재 프로토타입)

```
언니들의 미용실 리디자인.html   ← 엔트리 (Design Canvas로 감싼 단일 아트보드)
design-canvas.jsx                ← 캔버스 셸 (스타터 컴포넌트)
shared.jsx                       ← PhoneShell, Icon, 데이터, HAIR_PALETTE
mood-playful.jsx                 ← Mood C 화면 전체 (예약/설정/모달)
DESIGN.md                        ← 이 문서
```

---

## 10. 추후 작업 체크리스트

- [ ] 고객 관리 화면 (검색, 카드 그리드)
- [ ] 디자이너 관리 화면 (활성/비활성 토글)
- [ ] 통계 대시보드 (차트 — bar/line, mint+peach 톤)
- [ ] 영업 설정 (요일별 시간, 점심시간, 휴일 캘린더)
- [ ] PIN / Face ID 잠금 화면
- [ ] 데이터 백업 (iCloud / Google Drive / 로컬)
- [ ] iPad 2열 그리드 레이아웃
- [ ] 다크 모드 토큰 매핑
