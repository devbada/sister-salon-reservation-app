# [작업지시서] Phase B-3 — 모바일 예약 타임라인 리팩토링

> 선행: Phase C-1+C-3 완료 (Hair Color + VIP). 이제 예약 카드에 머리색 아바타가 들어가 있음.
> 참고: `DESIGN.md` §5.4 TimelineEntry, `docs/design/mood-playful.jsx` 의 `TimelineEntry` 함수
> 참고 스크린샷: 첨부 첫 번째 "오늘의 예약" 화면의 좌측 시간 컬럼 + 상태 도트 + 연결선 타임라인
>
> 작성일: 2026-05-12
> 대상 버전: v2.0.0 유지 (출시 전까지 누적)

---

## 1. 작업 목표

`ReservationTable.tsx` 의 **모바일 카드 뷰**를 단순 카드 리스트 → **좌측 시간 컬럼 + 상태 도트 + 연결선** 의 타임라인 레이아웃으로 전환한다.

데스크탑 테이블 뷰(`lg:block`)는 그대로 유지하고, 모바일(`lg:hidden`) 영역만 재구성한다.

### 왜 지금?
- C-1+C-3에서 HairAvatar가 카드 좌측에 들어갔지만, 이는 단순 카드의 사이드 아이콘일 뿐
- DESIGN.md의 시그니처 타임라인 (시간 ↔ 카드를 연결선으로 잇는 시각 흐름)이 빠져 있어 "하루의 흐름"이 잘 안 보임
- 데이터/도메인 변경 없이 시각만 손보는 작업이라 리스크 적고 임팩트 큼

---

## 2. 변경 항목

### 2.1 신규 컴포넌트

**`src/components/reservation/ReservationTimeline.tsx`** — 모바일 전용 타임라인 컨테이너
- props: `reservations: Reservation[]`, `onEdit`, `onRefresh` (ReservationTable과 동일 시그니처)
- 내부에서 `TimelineEntry` 를 반복 렌더
- 빈 상태 처리도 자체 포함

**`src/components/reservation/TimelineEntry.tsx`** — 단일 항목 (시간 컬럼 + 카드)
- props: `reservation`, `isLast` (마지막은 연결선 미표시), `onEdit`, `onStatusChange`, `onDelete`, `designerName`
- 내부 구조:
  - 좌측 컬럼 `width: 50px`
    - 시간(13px 700, ink)
    - 상태 도트(14px, 흰 보더 3px + 상태색 외곽 1.5px)
    - 다음 항목까지 잇는 세로 라인 (`width: 2px, background: line`)
  - 우측 카드 `border-radius: 22px, 1px solid line`
    - HairAvatar(42px) + 이름 + HairColorChip + 우측 상태 Chip
    - 서비스 · 소요시간 (12px sub)
    - 메모 있으면 peach 톤 노트 박스 (note 아이콘 + 텍스트)
    - 우측 상단에 ⋮ 메뉴 (수정/상태변경/삭제)

### 2.2 ReservationTable 수정

`src/components/reservation/ReservationTable.tsx`:
- 모바일 카드 영역(`<div className="lg:hidden ...">`) 통째 → `<ReservationTimeline ... />` 로 교체
- 데스크탑 테이블은 그대로
- 기존의 액션 핸들러(handleStatusChange, handleDelete, openMenu 등)는 ReservationTable 단에 유지하고, props 로 ReservationTimeline → TimelineEntry로 전달

### 2.3 신규 props 흐름

```
ReservationTable
  ├─ Desktop (lg:block) [기존 그대로]
  └─ ReservationTimeline (lg:hidden)
       ├─ TimelineEntry (각 예약)
       │    ├─ 좌측 컬럼 (시간 + 도트 + 라인)
       │    └─ 우측 카드 (Avatar + 정보 + 액션 메뉴)
       └─ 빈 상태 처리
```

### 2.4 소요시간(`duration`) 표시
- 현재 `Reservation` 타입에 `duration` 필드가 **없음**
- DESIGN.md/스크린샷에는 "커트 · 40분" 같이 분 단위 표기가 있지만, 도메인 확장이 필요
- **본 차수에서는 duration을 표시하지 않고**, 서비스명만 표시. duration은 후속 작업으로 별도 차수
  - 또는 임시로 service_type 별 기본 소요시간 매핑 상수를 두고 표시 (실제 DB 값은 아님). 디자인 시그니처 살리고 싶다면 이 경로 추천.
  - **채택**: 임시 매핑 상수(`SERVICE_DURATIONS`)를 `lib/serviceDurations.ts`에 두고 표시. 추후 DB 컬럼 추가 시 교체.

```ts
// src/lib/serviceDurations.ts
export const SERVICE_DURATIONS: Record<string, number> = {
  '커트': 40,
  '펌': 120,
  '염색': 90,
  '클리닉': 60,
  '스타일링': 30,
};

export function estimateDuration(serviceType?: string | null): number | null {
  if (!serviceType) return null;
  return SERVICE_DURATIONS[serviceType] ?? null;
}
```

---

## 3. UX 디테일

### 3.1 상태 도트 색상 (DESIGN.md §2.3 그대로)
- pending → peach (`var(--color-warning)`)
- confirmed → mint (`var(--color-primary-400)`)
- completed → lilac (`var(--color-secondary-400)`)
- cancelled → gray (`var(--color-gray-300)`)
- no_show → rose (`var(--color-error)`)

### 3.2 연결선 처리
- 첫 항목 좌측 라인은 위쪽 절반만, 마지막은 아래쪽 없음
- 단일 항목(reservations.length === 1)일 때는 라인 생략
- 라인 색상: `var(--color-line)`, 굵기 2px

### 3.3 메모 박스
- DESIGN.md mood-playful 그대로
- `background: var(--color-warning-light)` (peach bg)
- `color: var(--color-warning-ink)`
- padding `8px 12px`, radius `12px`
- 좌측에 note 아이콘 (13px), 우측 텍스트

### 3.4 액션 메뉴
- 기존 ⋮ 메뉴 UX는 유지 (학습 비용 없음)
- 위치: 카드 우측 상단 (status chip 아래 또는 옆)
- 옵션: "확정 / 완료 / 취소 / 노쇼"는 valid transitions만 노출 (현재 로직 그대로)
- "수정" / "삭제" 도 그대로

### 3.5 카드 자체 탭
- 본 차수에서는 카드 클릭이 "수정"을 트리거하도록 하면 자연스럽지만, 학습 비용이 있음
- **채택**: 카드 클릭은 아무 동작 안 함. 액션은 ⋮ 메뉴로만. (단순함 우선)

---

## 4. 영향 받는 파일

### 신규
- [ ] `src/components/reservation/ReservationTimeline.tsx`
- [ ] `src/components/reservation/TimelineEntry.tsx`
- [ ] `src/lib/serviceDurations.ts` (임시 매핑 상수)

### 수정
- [ ] `src/components/reservation/ReservationTable.tsx` — 모바일 영역만 `<ReservationTimeline>` 으로 교체. 데스크탑 테이블 + 액션 핸들러 그대로

### 변경 없음
- 타입 (`Reservation` 인터페이스)
- 백엔드 (Rust, DB)
- 데스크탑 테이블

---

## 5. 작업 순서 (제안)

1. `serviceDurations.ts` 상수 추가
2. `TimelineEntry.tsx` 생성 (단일 카드)
3. `ReservationTimeline.tsx` 생성 (목록 + 빈 상태)
4. `ReservationTable.tsx` 의 `<div className="lg:hidden ...">` 영역을 `<ReservationTimeline />` 호출로 교체
5. 액션 핸들러(`handleStatusChange`, `handleDelete`)를 props로 흘려보내기
6. TypeScript 타입체크 + 시각 검수

예상 작업량: 작은~중간 (Phase A 정도). 백엔드 작업이 없어 빠름.

---

## 6. 엣지 / 회귀 케이스

- 빈 예약 리스트 → 기존 ReservationTable의 empty-state 로직 유지
- 머리 색상 없는 고객 → HairAvatar가 회색 `?` 폴백 (이미 처리됨)
- 메모 없는 예약 → 메모 박스 자체 미렌더
- 단일 예약 → 연결선 생략 (`isLast === true && index === 0`)
- 데스크탑 테이블 → 변화 없음 보장 (lg:block 영역은 손대지 않음)
- 액션 메뉴 외부 클릭 시 닫힘 (기존 동작 유지)
- 상태 변경 중 로딩 인디케이터 (`loading === r.id`) 표시 유지

---

## 7. 완료 기준 (DoD)

### 시각
- [ ] 모바일 화면에서 예약 리스트가 좌측 시간 컬럼 + 상태 도트 + 연결선의 타임라인으로 렌더됨
- [ ] 각 카드는 22px 라운드 + 1px line 보더, HairAvatar(42px) + 이름 + HairColorChip + 상태 Chip
- [ ] 서비스명 + 소요시간 (있을 때) 표시
- [ ] 메모가 있으면 peach 톤 노트 박스 표시
- [ ] 단일 항목 시 연결선 생략
- [ ] 빈 상태 (예약 0건) 친절한 안내 메시지

### 기능
- [ ] ⋮ 메뉴에서 상태 변경 / 수정 / 삭제 모두 동작 (기존과 동일)
- [ ] 로딩 인디케이터 정상 동작
- [ ] 데스크탑 테이블 뷰는 변화 없음

### 검증
- [ ] `npx tsc --noEmit` 통과
- [ ] (사용자 머신) `npm run tauri ios dev` 시뮬레이터 시각 검수
- [ ] (사용자 머신) 모바일 가로 모드 / iPad에서도 깨지지 않음

---

## 8. 후속 작업 (Backlog)

- `reservations.duration` DB 컬럼 추가 → 임시 매핑 제거 (Phase 별도 차수)
- 카드 탭 시 디테일 시트 (시술 사진, 메모 전체 보기 등)
- 스와이프 액션 (왼/오른쪽 스와이프로 상태 변경)
- 시간 충돌 / 휴게시간 시각 표시 (영업시간 모듈과 연계)
- ReservationTable 데스크탑 행에도 HairAvatar 추가 (C-3 보류분)
