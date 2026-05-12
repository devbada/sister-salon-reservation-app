# Phase 1: 시술 차트 + 사진 아카이브 (로컬)

> **상세 SPEC**: [specs/01-treatment-chart.md](./specs/01-treatment-chart.md) — 데이터 모델, Rust 타입, UI 흐름, 동의 처리 등 구현 디테일

## 목표

헤어 1인샵 원장이 **시술 시 차트와 사진을 한 번에 기록**할 수 있는 핵심 가치 기능 출시. 모든 데이터(텍스트 + 사진)는 디바이스 로컬에 저장.

## 배경

- 공비서가 절대 못 따라오는 차별점은 **헤어 도메인 특화 시술 차트**
- 현재 `reservations.service_type`은 단순 TEXT 한 필드 → 헤어 디테일 표현 불가
- 사진 처리 인프라가 코드에 전무 (이미지 crate, 카메라 플러그인 모두 없음)
- 사진 사용은 **개인정보보호법상 고객 동의 필수**

## 작업 목록

### 1. DB 스키마 확장

- [ ] `treatment_records` 테이블 신설
  - 기본: `id`, `reservation_id`(FK), `customer_id`(FK), `designer_id`(FK)
  - 모발 진단: `hair_volume`, `hair_thickness`, `damage_level`(1~5), `scalp_condition`, `curl_type`
  - 컬러 시술: `color_brand`, `color_number`, `developer_percent`, `mix_ratio`, `processing_time`, `temperature`
  - 펌 시술: `perm_solution`, `first_solution_time`, `neutralizer_time`, `winding_size`, `curl_strength`
  - 메모: `notes` TEXT
  - 동의 플래그: `photo_consent_status` (`none` / `pending` / `agreed` / `declined`)
  - 타임스탬프: `created_at`, `updated_at`
- [ ] `treatment_photos` 테이블 신설
  - `id`, `treatment_record_id`(FK)
  - `photo_type` (`before` / `after` / `process`)
  - `file_path` (앱 데이터 디렉터리 기준 상대 경로)
  - `thumbnail_path`
  - `taken_at`
- [ ] 스키마 마이그레이션 로직 (`db/schema.rs` 갱신)
- [ ] 인덱스: `treatment_records(customer_id)`, `treatment_records(reservation_id)`

### 2. Tauri 커맨드 (Rust)

- [ ] `commands/treatments.rs` 신규 모듈
  - `create_treatment_record`, `update_treatment_record`, `get_treatment_record`
  - `get_treatments_by_customer`, `get_treatments_by_reservation`
  - `delete_treatment_record`
- [ ] 사진 관련 커맨드
  - `save_treatment_photo` (파일 저장 + DB 메타 등록)
  - `delete_treatment_photo`
  - `get_photo_thumbnail`
  - `update_photo_consent` (동의 상태 변경)
- [ ] 이미지 처리 서비스 (`services/image.rs`)
  - `image` crate 추가
  - 리사이즈 (썸네일 생성)
  - 기본 Before/After 좌우 콜라주

### 3. 카메라 접근 (Mobile Native Bridge)

- [ ] **PoC 우선 수행** — Phase 1 최대 리스크 요인
- [ ] iOS: `AVFoundation` 또는 `UIImagePickerController` 접근
- [ ] Android: CameraX 또는 Intent 기반 접근
- [ ] Tauri ↔ native 통신 인터페이스 설계
- [ ] 대안: 시스템 카메라 앱 호출 후 결과 이미지만 받는 방식

### 4. 파일 시스템 구조

- [ ] 앱 데이터 디렉터리 내 사진 폴더 설계
  ```
  <app_data>/photos/
    ├── original/{treatment_id}/{photo_id}.jpg
    └── thumbnail/{treatment_id}/{photo_id}.jpg
  ```
- [ ] 사진 백업 zip 내보내기 기능 (수동, Excel 백업 옆에 배치)
- [ ] 사진 디렉터리 용량 모니터링 + 사용자 알림

### 5. Frontend UI

- [ ] 예약 상세에서 "시술 차트 작성" 진입점
- [ ] 시술 차트 입력 폼 (헤어 도메인 특화)
  - 컬러 시술 토글 + 펌 시술 토글 (둘 다 동시 가능한 케이스 지원)
  - 모발 진단 카드 (시각적 슬라이더 / 아이콘)
- [ ] 사진 첨부 영역 (촬영 / 갤러리 / 미리보기)
- [ ] Before/After 좌우 콜라주 미리보기
- [ ] 고객별 시술 이력 타임라인
- [ ] 다음 방문 시 "지난번 이렇게 하셨어요" 즉시 보여주기

### 6. 고객 사진 사용 동의 UX

- [ ] 사진 촬영 직후 동의 확인 화면
  - 동의 / 비공개 / 나중에 결정
- [ ] 동의 미수령 사진은 공유 버튼 잠금 (Phase 2 대비)
- [ ] 동의 이력 기록 (감사 추적용)
- [ ] 동의 철회 UI

### 7. 데이터 접근 레이어 확장

- [ ] Phase 0 추상화 레이어에 시술 차트 메서드 추가
- [ ] 사진 관련 메서드 추가 (경로 기반)

## 의도적으로 **제외**되는 작업

| 항목 | 미루는 시점 |
|------|-------------|
| SNS 자동 포맷 변환 (1:1, 9:16) | Phase 2 |
| 워터마크 합성 | Phase 2 |
| 공유 시트 native bridge | Phase 2 |
| 사진 클라우드 백업 | Phase 3 |
| 고객 주기 분석 | Phase 4 |

## 완료 조건 (DoD)

- 시술 진행 중: 차트 작성 → 사진 촬영 → 자동 첨부 흐름이 **30초 이내** 완료
- 동의 미수령 사진은 공유 차단 (UI 레벨)
- 100장 이상 사진 누적 시에도 앱 성능 정상
- 사진 zip 백업 기능 동작
- 고객별 시술 이력 타임라인에서 과거 시술 즉시 조회 가능

## 리스크

- **카메라 접근 PoC 실패**
  - 원인: Tauri 모바일 환경의 native bridge 제약
  - 대안: 시스템 카메라 앱 호출 후 결과 이미지만 받기
- **이미지 처리 성능**
  - Rust `image` crate가 모바일 CPU에서 충분히 빠른지 검증 필요
  - 대안: WebAssembly 기반 처리, 또는 native 측 처리
- **사용자 동의 거부 시 UX**
  - 동의 안 받은 사진은 활용도 0 → 디자이너 입력 의지 저하 가능
  - 보완: 동의 받기 쉬운 카톡 메시지 템플릿 제공
- **로컬 사진 누적 시 앱 용량**
  - 보완: 사용자에게 백업 가이드 강제 노출 (30장마다)

## 트레이드오프 (사진 로컬 저장 결정의 결과)

- 폰 분실 시 사진 전부 손실
- 멀티 디바이스(iPad + iPhone) 동기화 불가
- Web 버전에서 사진 표시 불가 → Web Phase 5+ 결정의 근거
- 결제 트리거 중 "사진 무제한", "클라우드 백업" 무게가 일시적으로 약해짐 → Phase 3에서 회복

## 데이터 모델 설계 가이드

`treatment_records` 테이블 컬럼은 헤어 도메인 특성상 **대부분 nullable**로 설계.
컬러만 한 손님, 펌만 한 손님, 컬러+펌 동시인 손님이 모두 한 테이블에 들어와야 함.

```sql
CREATE TABLE treatment_records (
    id TEXT PRIMARY KEY,
    reservation_id TEXT,
    customer_id TEXT NOT NULL,
    designer_id TEXT,

    -- 모발 진단 (선택)
    hair_volume TEXT,
    hair_thickness TEXT,
    damage_level INTEGER,
    scalp_condition TEXT,
    curl_type TEXT,

    -- 컬러 시술 (선택)
    color_brand TEXT,
    color_number TEXT,
    developer_percent INTEGER,
    mix_ratio TEXT,
    color_processing_time INTEGER,
    color_temperature INTEGER,

    -- 펌 시술 (선택)
    perm_solution TEXT,
    first_solution_time INTEGER,
    neutralizer_time INTEGER,
    winding_size TEXT,
    curl_strength TEXT,

    notes TEXT,
    photo_consent_status TEXT DEFAULT 'none',

    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),

    FOREIGN KEY (reservation_id) REFERENCES reservations(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id),
    FOREIGN KEY (designer_id) REFERENCES designers(id)
);
```

## 산출물

- `treatment_records`, `treatment_photos` 테이블
- `commands/treatments.rs`, `services/image.rs`
- 카메라 native bridge 코드 (iOS / Android)
- 시술 차트 입력 컴포넌트 + 동의 UX
- 고객별 시술 이력 타임라인 컴포넌트

## 다음 Phase 진입 조건

- Phase 1 DoD 완료
- 실사용자 베타 피드백 1회 이상 수집
- Phase 2 SNS 변환 SPEC 초안 준비 완료
