# [작업지시서] Phase C-1 + C-3 — 고객 도메인 확장 & Hair Color 시스템

> 선행:
> - `REDESIGN-UX-WORK-ORDER.md` (Phase A·B 완료)
> - `DESIGN.md` §2.4 머리 색상 팔레트, §5.3 Hair Avatar
> - 참고 스크린샷: 고객 화면("우리 단골들") + 신규 예약 모달의 색상 선택기
>
> 작성일: 2026-05-12
> 대상 빌드: v2.1.0 (또는 v3.0.0 — §10 버전 정책 참조)

---

## 1. 작업 목표

본 Phase 이전까지 본 앱의 핵심 시그니처인 **"머리 색상으로 고객을 한눈에 인지"** 가 빠져있다. 이번 차수에서 이를 완성하고, 동시에 고객 화면을 "우리 단골들" 톤으로 재구성한다.

### 핵심 산출물
1. **Hair Color 시스템** — 8종 팔레트 상수 + Hair Avatar / Picker / Chip 3종 공용 컴포넌트
2. **고객 도메인 확장** — `hair_color_hex`, `vip`, `visit_count`(파생), `last_visit_date`(파생)
3. **고객 화면 재구성** — 필터 탭(전체/VIP/이번달방문/신규), 카드 디자인 일신
4. **신규 예약 모달** — 머리 색상 선택기 + 기존 고객 선택 시 자동 채움

---

## 2. 사전 결정 사항 (정책)

각 항목은 **추천**을 그대로 따르되, 실제 구현 시 사용자가 의사 결정해야 하는 사안.

### 2.1 VIP 판정 방식
- (A) **수동**: 사장님이 고객 카드 메뉴에서 VIP 토글 ✅ **추천**
- (B) 자동: 방문 횟수 ≥ N(예: 10) 또는 직전 90일 방문이 ≥ 3회 등 규칙 기반
- (C) 혼합: 자동 + 수동 override

**채택**: (A) 수동. DB는 `customers.is_vip BOOLEAN`. 자동화는 후속 차수에서 검토.

### 2.2 방문 횟수 / 최근 방문일 산출
- (A) **실시간 계산** — `reservations`에서 `status IN ('completed','confirmed')`인 행을 고객 ID로 count ✅ **추천**
- (B) `customers.visit_count` 캐시 컬럼 (insert/update 트리거 또는 이벤트로 갱신)

**채택**: (A) 실시간 계산. 단일 살롱 데이터 양에서 성능 이슈 없음. SQL view 또는 Rust 단의 join 쿼리로 구현. `last_visit_date`도 동일하게 `MAX(date) WHERE status='completed'`로 산출.

### 2.3 신규 고객 판정
- `customers.created_at`이 **이번 달 안에 있는 고객**을 "신규"로 분류.

### 2.4 머리 색상 저장 위치
- `customers.hair_color_hex` — 현재 색상 (가장 최근 시술 또는 사장님이 수동 지정)
- `reservations.hair_color_hex` — **시술 시점 스냅샷**. 고객의 색이 바뀌어도 과거 예약은 당시 색을 유지.

> 예약을 만들 때 기본값은 고객의 현재 hair_color_hex. 시술 후 색이 바뀌면 마지막 completed 예약의 색을 customers 측으로 백필 (자동 또는 수동, 후속 결정).

### 2.5 팔레트 외 색상 사용
- 디자인 시그니처 유지를 위해 **자유 입력 금지**, 8종 팔레트 한정.
- 향후 팔레트 확장(예: 12종)은 가능하지만, 어디까지나 상수 추가만으로 처리.

---

## 3. 데이터 모델 변경

### 3.1 DB 마이그레이션 (SQLite)

```sql
-- v2.1.0 마이그레이션
-- customers 테이블 확장
ALTER TABLE customers ADD COLUMN hair_color_hex TEXT;       -- '#3D2418' 등
ALTER TABLE customers ADD COLUMN hair_color_name TEXT;       -- '다크 브라운' 등 (표시용)
ALTER TABLE customers ADD COLUMN is_vip INTEGER DEFAULT 0;   -- BOOLEAN as 0/1

-- reservations 테이블에 시술 시점 스냅샷 추가
ALTER TABLE reservations ADD COLUMN hair_color_hex TEXT;
ALTER TABLE reservations ADD COLUMN hair_color_name TEXT;

-- 인덱스 (필터 성능 보강 — 단일 살롱 규모면 선택)
CREATE INDEX IF NOT EXISTS idx_customers_is_vip ON customers(is_vip);
CREATE INDEX IF NOT EXISTS idx_reservations_customer_status
  ON reservations(customer_id, status, date);
```

> **마이그레이션 전략**: `src-tauri/src/db/` 에 버전 기반 마이그레이션 시스템이 있다면 v2 마이그레이션 파일 추가. 없다면 `init.sql` 또는 schema 초기화 로직에서 `IF NOT EXISTS` / `PRAGMA table_info` 분기로 idempotent 하게 적용.

### 3.2 TypeScript 타입 확장 (`src/types/index.ts`)

```ts
export interface Customer {
  id: string;
  name: string;
  phone?: string;
  email?: string;
  notes?: string;
  // --- 신규 ---
  hairColorHex?: string;       // '#3D2418'
  hairColorName?: string;      // '다크 브라운'
  isVip?: boolean;
  // --- 파생(서버 조인 결과로 응답에 포함) ---
  visitCount?: number;
  lastVisitDate?: string;      // 'YYYY-MM-DD'
  createdAt: string;
}

export interface Reservation {
  // ... 기존 필드
  hairColorHex?: string;       // 시술 시점 스냅샷
  hairColorName?: string;
}

// 신규 — 팔레트 상수
export interface HairColor {
  hex: string;
  name: string;
}
```

### 3.3 Rust 측 모델 (`src-tauri/src/db/models.rs` 가정)

```rust
#[derive(Serialize, Deserialize, Clone)]
pub struct Customer {
    pub id: String,
    pub name: String,
    pub phone: Option<String>,
    pub email: Option<String>,
    pub notes: Option<String>,
    pub hair_color_hex: Option<String>,
    pub hair_color_name: Option<String>,
    pub is_vip: bool,
    // 파생 — DB join 결과로 채워짐
    pub visit_count: Option<i64>,
    pub last_visit_date: Option<String>,
    pub created_at: String,
}
```

### 3.4 신규 명령(Tauri commands)
- `set_customer_vip(customer_id: String, is_vip: bool) -> Result<(), String>`
- `set_customer_hair_color(customer_id: String, hex: String, name: String) -> Result<(), String>`
- 기존 `get_customers` / `search_customers` 응답에 `visitCount`, `lastVisitDate` join 필드 포함하도록 SQL 확장
- 신규 필터 옵션: `get_customers(filter: CustomerFilter)` — `All | Vip | VisitedThisMonth | NewThisMonth`

---

## 4. 컴포넌트 설계

### 4.1 팔레트 상수 — `src/lib/hairPalette.ts`

```ts
import type { HairColor } from '../types';

export const HAIR_PALETTE: HairColor[] = [
  { name: '내추럴 블랙',   hex: '#1A1612' },
  { name: '다크 브라운',   hex: '#3D2418' },
  { name: '카라멜 브라운', hex: '#8B5A2E' },
  { name: '애쉬 블론드',   hex: '#B8A788' },
  { name: '로즈 골드',     hex: '#C88878' },
  { name: '레드 카퍼',     hex: '#B04A2A' },
  { name: '라벤더',        hex: '#9883B8' },
  { name: '민트 블루',     hex: '#7BAFB0' },
];

export function findHairColor(hex?: string): HairColor | undefined {
  if (!hex) return undefined;
  return HAIR_PALETTE.find((c) => c.hex.toLowerCase() === hex.toLowerCase());
}
```

### 4.2 신규 공용 컴포넌트 (3종) — `src/components/common/`

**`HairAvatar.tsx`** — DESIGN.md §5.3 그대로
- props: `hex` (필수), `size` (기본 44), `withGloss` (기본 true)
- radial gradient + inner shadow + outer ring (흰 2px + hex 20% 1px)
- hex가 없으면 회색 플레이스홀더 + `?` 표시

**`HairColorPicker.tsx`** — 모달 내 색상 선택기
- props: `value` (현재 hex), `onChange(hex, name)`
- 8col grid, 각 셀 `aspect-ratio: 1, border-radius: 50%`
- 선택 셀: `2.5px solid ink + outer mint ring`
- 상단에 `🎨 머리 색상 · 다크 브라운` 형식 라벨

**`HairColorChip.tsx`** — 카드/리스트의 인라인 칩
- props: `hex`, `name`, `size?` ('xs' | 'sm')
- 좌측: 8px 원형 dot (hex 색)
- 우측: 10~11px 글자 (`color: sub`)
- 보더: `1px solid line`, `border-radius: 999px`, padding `2px 8px 2px 6px`

### 4.3 화면 적용

| 화면 | 변경 |
|------|------|
| **CustomerManagement** | 헤더 그대로 + 필터 탭 4종 + 카드 디자인 신규 (avatar 좌측, 이름·VIP 배지, 전화번호, hair chip + 방문 N회 배지, 우측 최근 방문일) |
| **CustomerSearch** | 검색 드롭다운에 hair avatar(28px) 표시 |
| **AppointmentForm** | (1) 기존 고객 선택 → 색상 자동 채움 (2) 신규 고객 → HairColorPicker 노출 |
| **ReservationTable** | 모바일 카드 좌측 + 데스크탑 테이블의 이름 컬럼 좌측에 HairAvatar(28~32px) 표시 |
| **ReservationsHero** | 변경 없음 (Phase B-1에서 이미 완성) |

### 4.4 신규 필터 탭 컴포넌트 — `src/components/customer/CustomerFilterTabs.tsx`

- props: `value: CustomerFilter`, `onChange`, `counts: Record<CustomerFilter, number>`
- 탭: `전체 N` / `VIP N` / `이번 달 방문 N` / `신규 N`
- 디자인:
  - 비활성: 흰 배경 + 1px line + ink 텍스트 + 회색 카운트
  - 활성: ink 배경 + 흰 텍스트 + mint 카운트 배지

---

## 5. 작업 순서 (제안)

1. **사전 결정 사항 확인** (§2) — 사용자 컨펌
2. **DB 마이그레이션 작성** — `src-tauri/src/db/` 에 v2 마이그레이션
3. **Rust 모델 / SQL 쿼리 / Tauri 명령 확장** — `customers.rs`, `reservations.rs`
4. **TypeScript 타입 확장** — `src/types/index.ts`, `src/lib/tauri.ts`
5. **팔레트 상수 추가** — `src/lib/hairPalette.ts`
6. **공용 컴포넌트 3종 생성** — HairAvatar / HairColorPicker / HairColorChip
7. **CustomerManagement 재구성** — 카드 + 필터 탭
8. **CustomerSearch 보완** — avatar 표시
9. **AppointmentForm 색상 선택기 통합**
10. **ReservationTable에 avatar 적용**
11. **마이그레이션 시드 데이터 점검** — 기존 고객의 hair_color_hex는 NULL로 시작, 사장님이 점진적으로 채움
12. **검증**: 타입체크 + 시뮬레이터 시각 확인 + 마이그레이션 멱등성 확인

---

## 6. 영향 받는 파일 (체크리스트)

### 신규
- [ ] `src/lib/hairPalette.ts`
- [ ] `src/components/common/HairAvatar.tsx`
- [ ] `src/components/common/HairColorPicker.tsx`
- [ ] `src/components/common/HairColorChip.tsx`
- [ ] `src/components/customer/CustomerFilterTabs.tsx`
- [ ] `src-tauri/src/db/migrations/v2_hair_color.sql` (또는 동등 위치)

### 수정
- [ ] `src/types/index.ts` — Customer / Reservation / HairColor
- [ ] `src/lib/tauri.ts` — customer API에 setVip / setHairColor 추가, 필터 옵션 반영
- [ ] `src/components/customer/CustomerManagement.tsx` — 카드 신규 디자인 + 필터 탭 연동
- [ ] `src/components/customer/CustomerSearch.tsx` — avatar 표시
- [ ] `src/components/reservation/AppointmentForm.tsx` — 색상 선택기
- [ ] `src/components/reservation/ReservationTable.tsx` — avatar
- [ ] `src-tauri/src/commands/customers.rs` — CRUD + 새 명령
- [ ] `src-tauri/src/commands/reservations.rs` — hair_color_hex 스냅샷 처리
- [ ] `src-tauri/src/db/init.rs` (또는 마이그레이션 러너)

### 변경 없음
- 다크 모드 (별도 차수)
- 디자이너 도메인 (Phase C-2 별도)

---

## 7. UX 디테일

### 7.1 신규 예약 모달의 색상 선택기 위치
- `이름 / 전화번호` 인풋 바로 아래
- "🎨 머리 색상 · [선택된 색 이름]" 라벨
- 8개 원형 셀 grid, 선택 시 짧은 scale-in 애니메이션

### 7.2 색상 변경 시 동기화
- AppointmentForm에서 기존 고객 선택 → 고객의 `hair_color_hex` 자동 적용
- 예약 등록 시 `reservations.hair_color_hex`는 폼 값(시술 시점 스냅샷)으로, `customers.hair_color_hex`도 동일 값으로 갱신 (가장 최근 시술 색을 현재 색으로 간주)
- **단**, 사용자가 모달에서 "현재 색 유지" 같은 옵션을 꺼두면 customers 갱신은 스킵 (V2 백로그)

### 7.3 VIP 토글 위치
- 고객 카드 우상단 ⋯ 메뉴 → "VIP 지정 / 해제"
- 또는 카드 상세 화면(CustomerManagement의 편집 모달) 상단 토글

### 7.4 필터 탭 카운트
- 헤더 "총 N명"의 N도 현재 필터 기준 카운트로 동기화 (전체 탭이면 전체, VIP 탭이면 VIP만)

---

## 8. 엣지 / 회귀 케이스

- 기존 고객(`hair_color_hex IS NULL`) — Hair Avatar는 회색 플레이스홀더 + `?`
- 기존 예약(`reservations.hair_color_hex IS NULL`) — 동일 처리
- 마이그레이션 두 번 실행되어도 멱등성 보장 (`IF NOT EXISTS`, `PRAGMA table_info` 분기)
- VIP 토글 직후 필터 탭 카운트 즉시 갱신
- 8종 팔레트에 없는 hex가 DB에 들어가도 (예: 수동 SQL 편집) — HairAvatar는 그대로 렌더, Chip 이름은 "기타"로 폴백

---

## 9. 완료 기준 (DoD)

### 데이터 / 백엔드
- [x] 마이그레이션이 멱등 실행됨 (`ALTER TABLE` 후 에러 무시 패턴)
- [x] `get_customers` 응답에 `isVip`, `hairColorHex`, `hairColorName` 포함 (camelCase 직렬화)
- [x] `set_customer_vip`, `set_customer_hair_color` 명령 추가 + lib.rs 등록

### 공용 컴포넌트
- [x] `HairAvatar` — props(hex, size, withGloss, ariaLabel) 동작, hex 없을 때 회색 + `?` 폴백
- [x] `HairColorPicker` — 선택 시 onChange가 (hex, name) 모두 전달
- [x] `HairColorChip` — sm/xs 사이즈, 팔레트 외 hex일 때 DB 이름 폴백

### 화면
- [x] CustomerManagement 카드 — HairAvatar + 이름 + VIP 배지 + 전화 + HairColorChip + 방문횟수 + 최근방문일
- [x] CustomerFilterTabs — 전체/VIP/이번달방문/신규 4종 + 카운트 동기화, 헤더 `총 N명`도 필터 기준
- [x] CustomerSearch 드롭다운 + 선택 카드에 HairAvatar 표시
- [x] AppointmentForm — HairColorPicker 통합, 기존 고객 선택 시 자동 채움, 색 변경 시 customers 측 setHairColor 갱신
- [x] ReservationTable 모바일 카드 좌측 HairAvatar(36px)
- [ ] (후속) ReservationTable 데스크탑 테이블 행에도 HairAvatar — 본 차수 보류

### 폼 본체
- [x] 고객 등록 폼에 HairColorPicker + VIP 토글 통합

### 검증
- [x] `npx tsc --noEmit` 통과
- [ ] (사용자 머신) `cargo check --manifest-path src-tauri/Cargo.toml` 실행
- [ ] (사용자 머신) `npm run tauri ios dev` 시뮬레이터에서 모든 화면 시각 확인

---

## 10. 버전 정책

**채택**: 다음 App Store 출시 전까지 **`2.0.0` 유지**.

- 본 작업은 출시 시점까지 누적되는 v2.0.0 마일스톤의 일부로 취급
- 출시 직전에 한 번에 릴리즈 노트 작성 ("v2.0 — 새 디자인 + 고객을 한눈에")
- `package.json` / `Cargo.toml` / `tauri.conf.json` / `Info.plist` 모두 그대로 `2.0.0`

---

## 11. 후속(Phase C-2 / 그 후) 백로그

본 차수에서 다루지 않음:
- 디자이너 도메인 확장 (Phase C-2)
- 자동 VIP 판정 규칙 / 자동 색상 백필
- 고객 상세 화면 (방문 이력 타임라인)
- 모바일 예약 타임라인 (B-3)
- 다크 모드 전반 점검
