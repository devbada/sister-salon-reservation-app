# 언니들의 미용실 — 디자인 가이드

> 1인 살롱 운영자를 위한 예약 관리 앱의 디자인 시스템 문서
> Mood: **Playful Mint+Peach** — 라운디드, 친근하고 부드러운 톤

---

## 1. 디자인 개요

### 1.1 컨셉
- **타겟**: 1인 살롱(헤어 디자이너)을 운영하는 사장님
- **무드**: Playful — 둥글고 통통한(chunky) 셰이프, 부드러운 파스텔 컬러
- **차별점**: 머리 색상(hair color)을 아바타로 사용하여 한눈에 고객을 식별

### 1.2 디바이스 / 캔버스
- **타겟 디바이스**: iPhone (Dynamic Island 모델)
- **화면 크기**: `393 × 852` (logical px)
- **상태바 높이**: `54px`
- **홈 인디케이터 영역**: 하단 `8px`
- **세이프 에리어 패딩**: 좌우 `20px` 기본

### 1.3 화면 구성
하단 탭바를 통해 4개의 메인 스크린을 전환한다.

1. **예약 (Reservations)** — 오늘의 예약 타임라인, Hero stat card, 날짜 스트립
2. **고객 (Customers)** — 고객 관리
3. **디자이너 (Designers)** — 디자이너 관리
4. **설정 (Settings)** — 보안, 데이터 관리, 영업 설정, 통계

플로팅이 아닌 `+` 버튼은 예약 화면의 Hero stat card 우측에 배치되어 새 예약 모달을 띄운다.

---

## 2. 컬러 시스템

### 2.1 배경 / 표면 / 텍스트

| 토큰 | HEX | 용도 |
|------|-----|------|
| `bg` | `#F2FBF6` | 전체 배경 (민트 틴트가 살짝 들어간 오프화이트) |
| `card` | `#FFFFFF` | 카드/리스트 아이템 표면 |
| `ink` | `#1F2D27` | 메인 텍스트, 진한 배경 (탭바, 버튼 배경) |
| `sub` | `#6E7D74` | 보조 텍스트, 메타 정보 |
| `line` | `#E0EFE6` | 보더, 디바이더 |

### 2.2 시맨틱 컬러 (5종)

각 컬러는 메인(`*`), 배경(`*Bg`), 잉크(`*Ink`) 3단으로 구성하여 칩/배지/아이콘 박스에 일관되게 사용한다.

| 토큰 | Main | Background | Ink | 의미 |
|------|------|------------|-----|------|
| `mint` | `#86D4B0` | `#DBF3E6` | `#1F6B47` | **Primary** · 확정/성공 |
| `peach` | `#FFB199` | `#FFE2D6` | `#A8401C` | **Warning** · 대기중/주의 메모 |
| `lilac` | `#BFB0E8` | `#ECE5FB` | `#5C4AA8` | **Info** · 완료 |
| `rose` | `#F58FA8` | `#FCDCE5` | `#A8254A` | **Danger** · 노쇼/알림 dot |
| `gray` | `#C0CCC6` | `#E8EFEB` | `#5C6B63` | **Neutral** · 취소/비활성 |

### 2.3 상태별 컬러 매핑

| 예약 상태 | 컬러 토큰 | 라벨 |
|-----------|-----------|------|
| `pending` | peach | 대기중 |
| `confirmed` | mint | 확정 |
| `completed` | lilac | 완료 |
| `cancelled` | gray | 취소 |
| `noshow` | rose | 노쇼 |

### 2.4 머리 색상 팔레트 (Hair Palette)

총 8종. 고객 식별의 핵심 시각 요소로, 아바타 그라데이션 / 칩 / 색상 선택기에서 동일하게 사용된다.

| 이름 | HEX |
|------|-----|
| 내추럴 블랙 | `#1A1612` |
| 다크 브라운 | `#3D2418` |
| 카라멜 브라운 | `#8B5A2E` |
| 애쉬 블론드 | `#B8A788` |
| 로즈 골드 | `#C88878` |
| 레드 카퍼 | `#B04A2A` |
| 라벤더 | `#9883B8` |
| 민트 블루 | `#7BAFB0` |

---

## 3. 타이포그래피

### 3.1 폰트 패밀리
```
Pretendard, -apple-system, system-ui, sans-serif
```
Pretendard CDN을 사용한다.

### 3.2 타입 스케일

| 용도 | size | weight | letter-spacing |
|------|------|--------|----------------|
| Display (Hero 숫자) | `44px` | `800` | `-0.04em` |
| H1 (스크린 타이틀) | `26px` | `800` | `-0.03em` |
| H2 (모달 타이틀) | `24px` | `800` | `-0.03em` |
| H3 (카드 타이틀) | `16px` | `700` | `-0.02em` |
| Body Bold | `15px` | `700` | `-0.02em` |
| Body | `13–14px` | `600–700` | normal |
| Caption | `12px` | `600–700` | `-0.01em` |
| Micro | `10–11px` | `700` | `-0.01em` |

### 3.3 사용 규칙
- 스크린 진입 시 상단에 항상 `섹션 라벨(13px sub) + 타이틀(26px ink)` 2단 헤더를 둔다.
- 숫자는 `letter-spacing` 음수와 `font-weight: 800`을 적극 활용해 두께감을 준다.
- 한글 텍스트는 `letter-spacing: -0.02em` 기본.

---

## 4. 셰이프 & 스페이싱

### 4.1 Border Radius (Playful의 핵심)

| 토큰 | 값 | 적용 |
|------|-----|------|
| sm | `12px` | 인풋 내부 강조 박스 |
| md | `14px` | 인풋, 작은 칩 |
| lg | `18px` | 작은 카드, 데이트 셀 |
| xl | `22px` | 메인 카드 (Timeline, Settings item) |
| 2xl | `24px` | Hero card |
| 3xl | `32px` | 탭바, 모달 상단 |
| full | `999px` | Chip, 둥근 버튼, 아바타 |

> **원칙**: 컨테이너가 클수록 라운드 반경도 비례하여 크게. 정사각 모서리는 사용하지 않는다.

### 4.2 Spacing
4px 그리드 기준. 자주 쓰이는 값: `6 / 8 / 10 / 12 / 14 / 16 / 18 / 20 / 24px`

### 4.3 Padding 가이드

| 컴포넌트 | padding |
|----------|---------|
| 스크린 좌우 | `20px` |
| 메인 카드 (Timeline) | `14px 16px` |
| Hero card | `18px` |
| Settings item | `18px 18px` |
| 칩 (md) | `6px 12px` |
| 칩 (sm) | `4px 9px` |
| 인풋 | `0 14px`, height `44px` |
| 모달 | `14px 20px 32px` |

### 4.4 Shadow

| 용도 | 값 |
|------|-----|
| 탭바 | `0 12px 30px -8px rgba(31,45,39,0.35)` |
| 활성 데이트 셀 | `0 6px 14px -4px rgba(31,45,39,0.3)` |
| 카드 내부 (avatar inner highlight) | `inset 0 -2px 4px rgba(0,0,0,0.18)` |

> 일반 카드는 `border: 1px solid ${line}`만 사용하며, 그림자는 거의 사용하지 않는다 (플랫 + 보더 톤).

---

## 5. 핵심 컴포넌트

### 5.1 PhoneShell
디자인 캔버스에서 사용하는 iPhone 프레임. 상태바(9:41 / 신호 / Wi-Fi / 배터리), Dynamic Island, 홈 인디케이터를 포함한다. 실제 앱 구현 시에는 OS 위젯에 위임.

### 5.2 Chip (상태 칩)
```
[ dot · 라벨 ]   pill, 6×6 dot + 12px text
```
- size: `sm` (11px) / `md` (12px, 기본)
- 상태 토큰의 `bg + ink + dot` 색을 사용
- `font-weight: 700` 고정

### 5.3 Avatar (Hair Color Avatar)
머리 색상을 그대로 시각화한 원형 그라데이션 아바타. **이름 대신 색으로 고객을 인지**하는 것이 본 디자인의 핵심 아이덴티티.

- 라디얼 그라데이션: `35% 30%` 지점에서 하이라이트
- 외곽: `2px solid #fff + 1px hair-color@20%`
- 좌상단에 광택 하이라이트(blur 1.5px) 1개
- 기본 사이즈: `42–44px` (타임라인), 색상 선택기에서는 `aspect-ratio: 1, grid 8col`

### 5.4 TimelineEntry (예약 카드)
좌측 시간/도트/연결선 컬럼 (`width: 50px`) + 우측 카드 형태.

구성:
1. 시간 (13px / 700)
2. 상태 도트 (14px, 흰 보더 3px + 상태색 외곽 1.5px)
3. 카드 본문
   - 아바타 + 이름 + **머리 색상 칩** (인라인)
   - 서비스 · 소요시간 (12px sub)
   - 우측 상태 칩
4. 메모가 있으면 카드 하단에 peach 톤 노트 박스 추가 (note 아이콘 포함)

### 5.5 TabBar
```
position: absolute; bottom: 18px; left/right: 14px;
height: 70px; background: ink (#1F2D27); border-radius: 32px;
```
- 4개 탭: 예약 / 고객 / 디자이너 / 설정
- **활성 탭**: 가로 배치(icon + label), 민트 배경 캡슐, 폰트 13px
- **비활성 탭**: 세로 배치(icon + label), 컬러 `#A8B8AE`, 폰트 10px
- 전환 트랜지션 `0.25s`

### 5.6 Hero Stat Card (예약 화면)
```
linear-gradient(135deg, mint 0%, #B5E5C9 100%)
border-radius: 24px; padding: 18px;
```
- 좌측: "오늘 예약" 라벨 + 큰 숫자(44px) + 하위 메트릭(확정/대기/완료)
- 우측: `52px` 검정 원형 `+` 버튼 (민트 아이콘)
- 우상단 장식용 흰색 반투명 원 2개 (배경 데코)

### 5.7 Date Strip
가로 스크롤. 각 셀 `minWidth: 46px`, `borderRadius: 18px`.
- 비활성: 흰 배경, ink 텍스트
- 활성: ink 배경, 흰 텍스트, 그림자, 하단 민트 인디케이터 도트

### 5.8 Settings Item
```
[icon-box 48×48 bg/ink] [title 16px + sub 12.5px] [chevron]
```
- 아이콘 박스는 항목별 시맨틱 컬러(mint/peach/lilac/rose) 톤
- 보더: `1px solid line`, radius `22px`

### 5.9 Modal (Bottom Sheet)
- 백드롭: `rgba(31,45,39,0.45)`
- 상단 라운드만 `32px 32px 0 0`
- 상단 중앙 grab handle (`40 × 4` gray)
- 클릭 시 외부는 닫힘, 내부는 `e.stopPropagation()`
- 최대 높이 `88%`, 내부 스크롤

### 5.10 Button
| 종류 | 스타일 |
|------|--------|
| Primary CTA | `bg: ink, color: mint, height: 56, radius: 18, font 16/800` |
| Pill (서비스 선택) | `padding: 8 14, radius: 999, 선택 시 ink/mint, 비선택은 bg/ink + line border` |
| Icon Button (헤더) | `44 × 44, radius: 22, card bg + line border` |
| FAB-스타일 | Hero card 내부의 `52 × 52 ink 원형` 버튼 |

### 5.11 Input
```
height: 44; padding: 0 14px;
background: bg (#F2FBF6); border: 1px solid line;
border-radius: 14px; font-size: 14;
outline: none;
```

---

## 6. 아이콘

### 6.1 시스템
인라인 SVG, **stroked only**. 이모지는 본문 텍스트의 악센트로만 사용 (예: `오늘의 예약 ☀`, `살롱 관리 ✂`).

### 6.2 기본 설정
- ViewBox: `0 0 24 24`
- Stroke width: `1.6` (기본) / `2.0` (탭바, 강조)
- Linecap, linejoin: `round`
- Fill: `none`, Stroke: `currentColor`

### 6.3 아이콘 셋
`calendar, plus, user, users, scissors, settings, clock, chevronRight/Down/Left, search, phone, x, check, sparkle, bell, moreHorizontal, note, arrowRight, arrowDown, filter`

---

## 7. 상호작용 & 모션

| 상황 | 트랜지션 |
|------|----------|
| 탭바 전환 | `all 0.25s` |
| 모달 등장 | bottom sheet slide up (구현 시 `transform: translateY` + opacity, `~250ms ease-out` 권장) |
| 칩/버튼 hover | 사용하지 않음 (터치 디바이스 기준) |
| 활성 데이트 셀 | 그림자 + 인디케이터 도트 |
| 색상 선택 | `2.5px solid ink + outer mint ring` |

---

## 8. 한국어 UX 라이팅 톤

- 짧고 다정한 어휘 사용: "오늘의 예약", "새 예약 만들기", "예약 등록하기"
- 시간/날짜는 "5월 12일 화요일 ☀" 같이 요일 + 분위기 이모지 1개 정도
- 상태 라벨은 한국어 2자 단위 우선: 확정 / 대기중 / 완료 / 취소 / 노쇼
- 보조 설명은 절대 2줄을 넘기지 않는다

---

## 9. 데이터 모델 (디자인 기준)

### 9.1 Reservation
```
{
  id: number,
  time: 'HH:mm',
  name: string,
  phone: string,
  service: string,
  designer: string,
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'noshow',
  duration: number,           // 분
  note: string,
  hair: { name: string, hex: string }
}
```

### 9.2 Service 카탈로그 (모달 기본 칩)
`커트 / 뿌리염색 / 전체염색 / 펌 / 디지털펌 / 클리닉 / 드라이`

---

## 10. 파일 구조 참고

```
docs/design/
├── 언니들의 미용실 리디자인.html   # 엔트리 (DesignCanvas 마운트)
├── design-canvas.jsx              # 디자인 캔버스 프레임(피그마풍 뷰어)
├── shared.jsx                     # 샘플 데이터 / 아이콘 / PhoneShell
├── mood-playful.jsx               # 실제 화면 시안 (구현 참조 대상)
└── uploads/                       # 시안 스크린샷 (참고용)
    ├── 01-reservations.png
    ├── 02-new-reservation.png
    ├── 03-customers.png
    └── ...
```

> **개발 시 구현 참조의 기준 파일은 `mood-playful.jsx`다.**
> `design-canvas.jsx`는 디자인 시안을 보여주는 뷰어이므로 앱 구현과는 무관하다.

---

## 11. 구현 체크리스트

신규 화면을 추가할 때 다음을 확인한다.

- [ ] 배경은 `#F2FBF6`, 카드는 `#FFFFFF`인가
- [ ] 모든 모서리에 적절한 큰 라운드(`>= 14px`)가 적용되었는가
- [ ] 상태 표시는 5개 시맨틱 컬러 토큰 중 하나를 사용했는가
- [ ] 텍스트 위계는 `26 / 16 / 13 / 12 / 11` 안에서 정해졌는가
- [ ] 한글 본문에 `letter-spacing: -0.02em`이 적용되었는가
- [ ] 보더는 `1px solid #E0EFE6`인가 (그림자 남용 금지)
- [ ] 하단 탭바 영역(`bottom: 88px` 가량)에 콘텐츠가 가려지지 않도록 `paddingBottom: 130`을 확보했는가
- [ ] 액션 버튼의 텍스트가 8자를 넘지 않는가 ("예약 등록하기" 정도가 적정)
