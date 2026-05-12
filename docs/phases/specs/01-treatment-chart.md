# SPEC: 시술 차트 (헤어 도메인 특화)

> **소속 Phase**: [Phase 1 — 시술 차트 + 사진 아카이브](../phase-1-treatment-chart.md)
> **상태**: 초안 (Draft)
> **최초 작성**: 2026-05-12

## 1. 목적과 배경

### 1.1 왜 만드는가

공비서를 포함한 기존 뷰티 SaaS의 가장 큰 약점은 **헤어 시술의 도메인 디테일이 없다**는 것이다. 13개 버티컬을 모두 커버하는 만능 도구는 한 분야 깊이로는 불가능하다.

이 SPEC은 헤어 1인샵 원장이 시술 중 **30초 이내에 필요한 정보를 빠짐없이 기록**할 수 있는 차트 시스템을 정의한다. 차트가 깊이 있게 쌓일수록 Phase 2의 SNS 콘텐츠, Phase 4의 주기 분석이 모두 풍부해진다.

### 1.2 핵심 가치

- **헤어 도메인 특화**: 컬러 레시피 / 펌 약제 / 모발 진단 등 헤어 디자이너가 실제로 메모하는 정보 그대로
- **시술 흐름 통합**: 차트 작성 → 사진 촬영 → 자동 첨부의 마찰 없는 흐름
- **누적의 가치**: 한 고객의 시술 이력 누적 → "지난번 이렇게 하셨어요" 즉시 회상

### 1.3 회의에서 결정된 기조 (재확인)

- 사진은 **로컬 디바이스에만 저장** (MVP 단순화)
- 고객 사진은 **사용 동의 처리 필수** (개인정보보호법)
- 헤어 시술 차트는 회의 결정 **1순위** 기능

## 2. 사용자 시나리오

### 2.1 메인 시나리오 — 시술 중 차트 작성

```
1. 원장: 고객 예약 시간 도래, 시술 시작
2. 원장: 앱에서 해당 예약 카드 진입 → "시술 차트 작성" 버튼
3. 시스템: 시술 차트 입력 화면 표시 (예약/고객 정보 자동 채움)
4. 원장: 모발 진단 카드에서 모량/굵기/손상도 등 빠르게 입력
5. 원장: 컬러 시술 토글 → 브랜드/번호/디벨로퍼/시간 입력
6. 원장: 펌 시술 동시 진행 시 펌 토글도 ON → 약제/시간 입력
7. 원장: 시술 시작 직전 Before 사진 촬영 → 자동 첨부
8. (시술 진행)
9. 원장: 시술 완료 후 After 사진 촬영 → 자동 첨부
10. 시스템: Before/After 좌우 콜라주 자동 생성, 차트 저장
11. 원장: 고객에게 사진 사용 동의 확인 (현장 또는 카톡)
12. 시스템: 동의 상태 기록
```

### 2.2 보조 시나리오 — 단골 재방문 시 이력 확인

```
1. 원장: 단골 고객 예약 카드 진입
2. 시스템: "지난번 시술" 카드 자동 노출 (가장 최근 시술 요약)
3. 원장: "시술 이력 전체 보기" 탭
4. 시스템: 타임라인 형식으로 과거 시술 목록 표시
5. 원장: 특정 시술 클릭 → 당시 차트 + 사진 확인
6. 원장: "이번에도 같은 컬러로" → 새 차트 작성 시 이전 값 자동 복제
```

### 2.3 보조 시나리오 — 동의 미수령 사진 공유 시도

```
1. 원장: 갤러리에서 사진 선택 → 공유 버튼 탭
2. 시스템: 동의 상태 확인 → 미수령(none/pending/declined)이면 공유 차단
3. 시스템: 안내 모달 — "고객 동의가 없는 사진은 공유할 수 없습니다"
4. 시스템: "지금 동의 요청 보내기" 버튼 제공
5. 원장: 동의 요청 → 카톡 메시지 템플릿 자동 복사
6. (고객 응답 후) 원장: 동의 상태 수동 갱신 → 공유 가능
```

## 3. 데이터 모델

### 3.1 treatment_records 테이블

```sql
CREATE TABLE treatment_records (
    id TEXT PRIMARY KEY,
    reservation_id TEXT,
    customer_id TEXT NOT NULL,
    designer_id TEXT,

    -- 모발 진단 (전체 선택)
    hair_volume TEXT,            -- 'low' | 'medium' | 'high'
    hair_thickness TEXT,         -- 'thin' | 'normal' | 'thick'
    damage_level INTEGER,        -- 1~5
    scalp_condition TEXT,        -- 'dry' | 'normal' | 'oily' | 'sensitive'
    curl_type TEXT,              -- 'straight' | 'wavy' | 'curly' | 'coily'

    -- 컬러 시술 (전체 nullable)
    has_color INTEGER DEFAULT 0,
    color_brand TEXT,            -- 'loreal' | 'schwarzkopf' | 'wella' | 'milbon' | 'other'
    color_number TEXT,           -- 예: '7N + 8.43'
    developer_percent INTEGER,   -- 6, 12, 20, 30, 40 (volume vol)
    mix_ratio TEXT,              -- 예: '1:1' | '1:1.5' | '1:2'
    color_processing_time INTEGER, -- 분 단위
    color_temperature INTEGER,   -- 섭씨

    -- 펌 시술 (전체 nullable)
    has_perm INTEGER DEFAULT 0,
    perm_solution TEXT,
    first_solution_time INTEGER, -- 분 단위
    neutralizer_time INTEGER,    -- 분 단위
    winding_size TEXT,           -- 'XS' | 'S' | 'M' | 'L' | 'XL'
    curl_strength TEXT,          -- 'weak' | 'medium' | 'strong'

    -- 컷 / 기타 시술
    cut_type TEXT,               -- 자유 입력
    other_services TEXT,         -- 자유 입력

    -- 메모 / 동의
    notes TEXT,
    photo_consent_status TEXT DEFAULT 'none',
        -- 'none' | 'pending' | 'agreed' | 'declined'
    consent_recorded_at TEXT,

    -- 타임스탬프
    created_at TEXT DEFAULT (datetime('now')),
    updated_at TEXT DEFAULT (datetime('now')),

    FOREIGN KEY (reservation_id) REFERENCES reservations(id) ON DELETE SET NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (designer_id) REFERENCES designers(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS idx_treatment_customer ON treatment_records(customer_id);
CREATE INDEX IF NOT EXISTS idx_treatment_reservation ON treatment_records(reservation_id);
CREATE INDEX IF NOT EXISTS idx_treatment_designer ON treatment_records(designer_id);
CREATE INDEX IF NOT EXISTS idx_treatment_created ON treatment_records(created_at);
```

### 3.2 treatment_photos 테이블

```sql
CREATE TABLE treatment_photos (
    id TEXT PRIMARY KEY,
    treatment_record_id TEXT NOT NULL,
    photo_type TEXT NOT NULL,    -- 'before' | 'after' | 'process'

    -- 파일 경로 (앱 데이터 디렉터리 기준 상대 경로)
    file_path TEXT NOT NULL,
    thumbnail_path TEXT NOT NULL,
    file_size INTEGER,           -- bytes
    width INTEGER,
    height INTEGER,

    taken_at TEXT DEFAULT (datetime('now')),
    created_at TEXT DEFAULT (datetime('now')),

    FOREIGN KEY (treatment_record_id) REFERENCES treatment_records(id) ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_photo_treatment ON treatment_photos(treatment_record_id);
CREATE INDEX IF NOT EXISTS idx_photo_type ON treatment_photos(photo_type);
```

### 3.3 마이그레이션 방향

- 신규 테이블만 추가 (기존 `reservations` 스키마 변경 없음)
- `db/schema.rs`의 `SCHEMA` 상수에 `CREATE TABLE IF NOT EXISTS` 구문 추가
- 기존 사용자 데이터에 영향 없음

### 3.4 기존 `reservations.service_type`과의 관계

- 기존 필드는 단순 텍스트 그대로 유지 (하위 호환)
- 시술 차트가 작성된 예약은 `treatment_records` 조회로 디테일 확인
- 시술 차트 미작성 예약은 기존 `service_type`만 표시

## 4. Rust 백엔드

### 4.1 모듈 구조

```
src-tauri/src/
├── commands/
│   ├── treatments.rs           # 신규
│   └── treatment_photos.rs     # 신규 (또는 treatments.rs 통합)
├── services/
│   └── image.rs                # 신규 — 이미지 처리
└── db/
    └── schema.rs               # 시술 차트 테이블 추가
```

### 4.2 핵심 타입

```rust
// src-tauri/src/commands/treatments.rs

#[derive(Debug, Serialize, Deserialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TreatmentRecord {
    pub id: String,
    pub reservation_id: Option<String>,
    pub customer_id: String,
    pub designer_id: Option<String>,

    // 모발 진단
    pub hair_volume: Option<String>,
    pub hair_thickness: Option<String>,
    pub damage_level: Option<i32>,
    pub scalp_condition: Option<String>,
    pub curl_type: Option<String>,

    // 컬러
    pub has_color: bool,
    pub color_brand: Option<String>,
    pub color_number: Option<String>,
    pub developer_percent: Option<i32>,
    pub mix_ratio: Option<String>,
    pub color_processing_time: Option<i32>,
    pub color_temperature: Option<i32>,

    // 펌
    pub has_perm: bool,
    pub perm_solution: Option<String>,
    pub first_solution_time: Option<i32>,
    pub neutralizer_time: Option<i32>,
    pub winding_size: Option<String>,
    pub curl_strength: Option<String>,

    // 컷 / 기타
    pub cut_type: Option<String>,
    pub other_services: Option<String>,

    // 메모 / 동의
    pub notes: Option<String>,
    pub photo_consent_status: String,
    pub consent_recorded_at: Option<String>,

    pub created_at: String,
    pub updated_at: String,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CreateTreatmentRecordInput {
    pub reservation_id: Option<String>,
    pub customer_id: String,
    pub designer_id: Option<String>,
    pub hair_volume: Option<String>,
    pub hair_thickness: Option<String>,
    pub damage_level: Option<i32>,
    pub scalp_condition: Option<String>,
    pub curl_type: Option<String>,
    pub has_color: Option<bool>,
    pub color_brand: Option<String>,
    pub color_number: Option<String>,
    pub developer_percent: Option<i32>,
    pub mix_ratio: Option<String>,
    pub color_processing_time: Option<i32>,
    pub color_temperature: Option<i32>,
    pub has_perm: Option<bool>,
    pub perm_solution: Option<String>,
    pub first_solution_time: Option<i32>,
    pub neutralizer_time: Option<i32>,
    pub winding_size: Option<String>,
    pub curl_strength: Option<String>,
    pub cut_type: Option<String>,
    pub other_services: Option<String>,
    pub notes: Option<String>,
}

#[derive(Debug, Serialize, Deserialize, Clone)]
#[serde(rename_all = "camelCase")]
pub struct TreatmentPhoto {
    pub id: String,
    pub treatment_record_id: String,
    pub photo_type: String,         // 'before' | 'after' | 'process'
    pub file_path: String,
    pub thumbnail_path: String,
    pub file_size: Option<i64>,
    pub width: Option<i32>,
    pub height: Option<i32>,
    pub taken_at: String,
    pub created_at: String,
}
```

### 4.3 Tauri 커맨드

```rust
// 시술 차트 CRUD
#[tauri::command]
pub fn create_treatment_record(
    db: State<DbState>,
    input: CreateTreatmentRecordInput,
) -> Result<TreatmentRecord, String>;

#[tauri::command]
pub fn update_treatment_record(
    db: State<DbState>,
    id: String,
    input: CreateTreatmentRecordInput,
) -> Result<TreatmentRecord, String>;

#[tauri::command]
pub fn get_treatment_record(
    db: State<DbState>,
    id: String,
) -> Result<TreatmentRecord, String>;

#[tauri::command]
pub fn get_treatments_by_customer(
    db: State<DbState>,
    customer_id: String,
) -> Result<Vec<TreatmentRecord>, String>;

#[tauri::command]
pub fn get_treatment_by_reservation(
    db: State<DbState>,
    reservation_id: String,
) -> Result<Option<TreatmentRecord>, String>;

#[tauri::command]
pub fn delete_treatment_record(
    db: State<DbState>,
    id: String,
) -> Result<(), String>;

// 사진 관리
#[tauri::command]
pub async fn save_treatment_photo(
    db: State<'_, DbState>,
    app: tauri::AppHandle,
    treatment_record_id: String,
    photo_type: String,
    image_data: Vec<u8>,         // 카메라/갤러리에서 받은 raw bytes
) -> Result<TreatmentPhoto, String>;

#[tauri::command]
pub fn get_treatment_photos(
    db: State<DbState>,
    treatment_record_id: String,
) -> Result<Vec<TreatmentPhoto>, String>;

#[tauri::command]
pub fn delete_treatment_photo(
    db: State<DbState>,
    id: String,
) -> Result<(), String>;

// 동의 관리
#[tauri::command]
pub fn update_photo_consent(
    db: State<DbState>,
    treatment_record_id: String,
    consent_status: String,      // 'agreed' | 'declined' | 'pending'
) -> Result<(), String>;

// 콜라주 생성
#[tauri::command]
pub async fn generate_before_after_collage(
    app: tauri::AppHandle,
    db: State<'_, DbState>,
    treatment_record_id: String,
) -> Result<String, String>;     // 생성된 콜라주 파일 경로 반환
```

### 4.4 이미지 처리 (`services/image.rs`)

- 의존성: `image = "0.25"` (또는 안정 버전)
- 핵심 함수:
  - `save_with_thumbnail(bytes: Vec<u8>) -> (file_path, thumbnail_path)`
  - `create_collage(before: &Path, after: &Path) -> PathBuf` (좌우 1:1)
  - `resize_image(input: &Path, max_dimension: u32) -> Vec<u8>`
- 썸네일 사이즈: 최대 변 400px
- 원본 압축: JPEG 품질 85, 최대 변 2048px (Galaxy / iPhone 원본은 너무 큼)

## 5. TypeScript 타입

```typescript
// src/types/treatment.ts

export type ConsentStatus = 'none' | 'pending' | 'agreed' | 'declined';
export type PhotoType = 'before' | 'after' | 'process';
export type HairVolume = 'low' | 'medium' | 'high';
export type HairThickness = 'thin' | 'normal' | 'thick';
export type ScalpCondition = 'dry' | 'normal' | 'oily' | 'sensitive';
export type CurlType = 'straight' | 'wavy' | 'curly' | 'coily';
export type ColorBrand = 'loreal' | 'schwarzkopf' | 'wella' | 'milbon' | 'other';
export type WindingSize = 'XS' | 'S' | 'M' | 'L' | 'XL';
export type CurlStrength = 'weak' | 'medium' | 'strong';

export interface TreatmentRecord {
  id: string;
  reservationId?: string;
  customerId: string;
  designerId?: string;

  // 모발 진단
  hairVolume?: HairVolume;
  hairThickness?: HairThickness;
  damageLevel?: number;       // 1~5
  scalpCondition?: ScalpCondition;
  curlType?: CurlType;

  // 컬러
  hasColor: boolean;
  colorBrand?: ColorBrand;
  colorNumber?: string;
  developerPercent?: number;
  mixRatio?: string;
  colorProcessingTime?: number;
  colorTemperature?: number;

  // 펌
  hasPerm: boolean;
  permSolution?: string;
  firstSolutionTime?: number;
  neutralizerTime?: number;
  windingSize?: WindingSize;
  curlStrength?: CurlStrength;

  // 컷 / 기타
  cutType?: string;
  otherServices?: string;

  // 메모 / 동의
  notes?: string;
  photoConsentStatus: ConsentStatus;
  consentRecordedAt?: string;

  createdAt: string;
  updatedAt: string;
}

export interface TreatmentPhoto {
  id: string;
  treatmentRecordId: string;
  photoType: PhotoType;
  filePath: string;
  thumbnailPath: string;
  fileSize?: number;
  width?: number;
  height?: number;
  takenAt: string;
  createdAt: string;
}

export interface CreateTreatmentRecordInput {
  reservationId?: string;
  customerId: string;
  designerId?: string;
  hairVolume?: HairVolume;
  // ... (TreatmentRecord에서 id, createdAt, updatedAt 제외)
}
```

### 5.1 데이터 접근 추상화 (Phase 0 통합)

```typescript
// src/lib/dataSource/index.ts 확장
export interface DataSource {
  // ... 기존 메서드
  // 시술 차트
  getTreatmentRecord(id: string): Promise<TreatmentRecord>;
  getTreatmentsByCustomer(customerId: string): Promise<TreatmentRecord[]>;
  getTreatmentByReservation(reservationId: string): Promise<TreatmentRecord | null>;
  createTreatmentRecord(input: CreateTreatmentRecordInput): Promise<TreatmentRecord>;
  updateTreatmentRecord(id: string, input: CreateTreatmentRecordInput): Promise<TreatmentRecord>;
  deleteTreatmentRecord(id: string): Promise<void>;

  // 사진
  saveTreatmentPhoto(treatmentRecordId: string, photoType: PhotoType, imageData: Uint8Array): Promise<TreatmentPhoto>;
  getTreatmentPhotos(treatmentRecordId: string): Promise<TreatmentPhoto[]>;
  deleteTreatmentPhoto(id: string): Promise<void>;

  // 동의
  updatePhotoConsent(treatmentRecordId: string, status: ConsentStatus): Promise<void>;

  // 콜라주
  generateBeforeAfterCollage(treatmentRecordId: string): Promise<string>;
}
```

## 6. UI / UX 흐름

### 6.1 화면 구성

```
src/components/treatment/
├── TreatmentChartForm.tsx         # 시술 차트 입력 폼 (메인)
├── HairDiagnosisCard.tsx          # 모발 진단 카드
├── ColorTreatmentSection.tsx      # 컬러 시술 입력
├── PermTreatmentSection.tsx       # 펌 시술 입력
├── PhotoAttachment.tsx            # 사진 첨부 영역
├── ConsentDialog.tsx              # 동의 확인 모달
├── BeforeAfterPreview.tsx         # Before/After 콜라주 미리보기
├── TreatmentHistoryTimeline.tsx   # 고객별 시술 이력 타임라인
└── TreatmentDetail.tsx            # 과거 시술 상세 보기
```

### 6.2 입력 폼 흐름

```
[예약 상세] "시술 차트 작성"
     ↓
[차트 입력 화면]
  ├── 헤더: 고객명 + 예약 시간
  ├── ① 모발 진단 카드 (접힘 상태로 시작, 펼치면 5개 필드)
  ├── ② 컬러 시술 토글 (OFF) → ON 시 입력 섹션 펼침
  │   ├── 브랜드 (드롭다운)
  │   ├── 번호 (텍스트 — 예: "7N + 8.43")
  │   ├── 디벨로퍼 (6/12/20/30/40 선택)
  │   ├── 비율 (1:1 / 1:1.5 / 1:2 / 커스텀)
  │   ├── 작용시간 (숫자 + 분)
  │   └── 온도 (숫자 + °C, 선택)
  ├── ③ 펌 시술 토글 (OFF) → ON 시 입력 섹션 펼침
  │   ├── 약제 (텍스트)
  │   ├── 1제 시간 / 중화제 시간
  │   ├── 와인딩 사이즈 (XS~XL)
  │   └── 컬 강도 (약/중/강)
  ├── ④ 컷 / 기타 (선택)
  ├── ⑤ 메모 (자유 입력)
  ├── ⑥ 사진 첨부 영역
  │   ├── Before 슬롯 (탭 → 카메라/갤러리 선택)
  │   ├── After 슬롯
  │   └── 기타 (process) 추가 가능
  └── [저장] 버튼
       ↓
[저장 직후]
  → Before/After 모두 있으면 콜라주 자동 생성
  → 동의 미수령 사진 있으면 동의 확인 모달
```

### 6.3 헤어 도메인 필드의 옵션값 (UI 드롭다운용)

#### 컬러 브랜드
- 로레알 (`loreal`)
- 슈바르츠코프 (`schwarzkopf`)
- 웰라 (`wella`)
- 밀본 (`milbon`)
- 기타 (`other`)

#### 모발 진단
| 필드 | 옵션 |
|------|------|
| 모량 | 적음 / 보통 / 많음 |
| 굵기 | 가늠 / 보통 / 굵음 |
| 손상도 | 1~5 단계 (시각적 슬라이더) |
| 두피 상태 | 건성 / 보통 / 지성 / 민감 |
| 컬 타입 | 직모 / 약간 컬 / 컬 / 강한 컬 |

#### 펌 와인딩 사이즈
XS, S, M, L, XL (시각적 비교 가능한 아이콘 첨부)

### 6.4 사진 첨부 UX

- 카메라 권한 없으면 시스템 권한 요청 화면 → 거부 시 갤러리만 가능
- Before/After 슬롯이 비어있으면 회색 placeholder + "+ 사진 추가"
- 사진 한 장 = 한 슬롯, 추가 사진은 process 타입으로 분류
- 사진 탭하면 큰 화면 미리보기 + 삭제 / 회전 / 동의 상태 변경
- **자동 정렬**: Before → After → process 순서로 표시

### 6.5 고객별 시술 이력 타임라인

```
[고객 상세 화면]
└── "시술 이력" 탭
    └── 타임라인 (최신순)
        ├── 2026-05-10 — 컬러 7N + 펌
        │   ├── [Before/After 콜라주 썸네일]
        │   └── 메모: "어깨 길이 단발"
        ├── 2026-03-15 — 컬러만
        └── 2026-01-20 — 신규 고객
```

각 카드 탭 시 시술 상세 화면 진입.

## 7. 헤어 도메인 필드의 검증 / 가이드

| 필드 | 검증 규칙 |
|------|----------|
| `damage_level` | 1~5 정수 |
| `developer_percent` | 6, 12, 20, 30, 40 중 선택 (기타는 자유 입력) |
| `*_time` 분 단위 | 1~120 범위 |
| `color_temperature` | 0~50 (°C) |
| `color_number` | 자유 텍스트, 최대 50자 |
| 필수 입력 | `customer_id` 만 필수, 나머지 모두 선택 |

`throw new NotAcceptableException` 패턴은 본 프로젝트(Tauri/Rust) 환경에서 직접 적용되지 않으므로, Rust 측에서는 `Result<T, String>` 의 `Err` 분기로 사용자 입력 오류를 반환. TODO-minam 주석으로 향후 메시지 다국어화 표시.

## 8. 동의 처리 흐름 (법적 요건)

### 8.1 상태 머신

```
[none] (초기 상태)
   ↓ (사진 촬영 후)
[pending] — 동의 요청 발송됨
   ↓ ↓
[agreed]  [declined]
   ↑          ↓
   └─── (수동 변경 가능) ───┘
```

### 8.2 트리거

- **사진 첨부 시점**: 자동으로 해당 시술 차트의 `photo_consent_status`가 `none` → `pending`
- **저장 직후 모달**: "이 사진을 SNS 공유에 사용하려면 고객 동의가 필요합니다"
  - "지금 카톡으로 요청 보내기" → 동의 요청 메시지 템플릿 복사
  - "나중에" → `pending` 상태 유지
- **수동 변경**: 시술 상세 화면에서 동의 상태 직접 변경

### 8.3 공유 차단

- `photo_consent_status != 'agreed'` 인 시술의 사진은 Phase 2 공유 기능에서 차단
- 갤러리 / 콜라주 미리보기에서는 표시되지만, 공유 버튼 비활성화 + 안내 툴팁

### 8.4 동의 이력 보존

- `consent_recorded_at` 컬럼에 마지막 변경 시각 기록
- 동의 철회 시에도 `created_at`은 유지 (감사 추적용)

## 9. 파일 시스템 구조

### 9.1 사진 저장 경로

```
<app_data_dir>/photos/
├── original/
│   └── {treatment_record_id}/
│       ├── {photo_id}_before.jpg
│       ├── {photo_id}_after.jpg
│       └── {photo_id}_process_001.jpg
├── thumbnail/
│   └── {treatment_record_id}/
│       └── {photo_id}_*.jpg
└── collage/
    └── {treatment_record_id}_collage.jpg
```

### 9.2 백업 / 정리

- Phase 1 시점: 수동 zip 백업 — `commands/backup.rs` 확장
- 시술 차트 삭제 시 ON DELETE CASCADE로 사진 메타 삭제 → 실파일도 정리 (별도 Rust 로직)

## 10. 테스트 시나리오

### 10.1 단위 테스트 (Rust)

- `create_treatment_record` — 필수 필드 누락 시 에러
- `create_treatment_record` — 정상 입력 시 ID 반환
- `get_treatments_by_customer` — 빈 결과 / 다건 결과
- `image::create_collage` — 가로/세로 비율 다른 입력 처리
- `update_photo_consent` — 상태 전이 검증

### 10.2 통합 테스트

- 시술 차트 생성 → 사진 첨부 → 콜라주 생성 → 동의 변경 → 삭제 cascade 확인
- DB 마이그레이션 — 기존 v1.0.1 DB에 신규 테이블 추가 시 무결성

### 10.3 수동 테스트 (iOS / Android)

- 카메라 접근 권한 거부 → 갤러리만 사용 가능한지
- 시술 차트 작성 → 30초 이내 완료 가능 여부 (UX 목표)
- 100장 사진 누적 후 앱 시작 속도
- 동의 미수령 사진의 공유 시도 차단 확인

## 11. 완료 조건 (DoD)

- 신규 테이블 2개 정상 생성 (마이그레이션 검증)
- 시술 차트 CRUD 커맨드 6개 모두 동작
- 사진 저장 / 썸네일 생성 / 콜라주 생성 동작
- 시술 입력 폼에서 30초 이내 작성 가능
- 동의 미수령 사진 공유 차단 동작 (UI 레벨)
- 고객별 시술 이력 타임라인 정상 렌더링
- iOS / Android 양쪽에서 카메라 접근 검증
- 데이터 접근 추상화 레이어에 모든 메서드 추가됨

## 12. 향후 확장 포인트

| 항목 | 비고 |
|------|------|
| 시술 차트 검색 (컬러 번호로) | Phase 4 통계 활용 |
| 시술 차트 PDF 내보내기 | Phase 4 |
| Supabase 동기화 시 user_id / synced_at 컬럼 추가 | Phase 3 |
| 다국어 옵션 라벨 | i18n 도입 시 |
| 약제 재고 연동 | Phase 5 옵션 E |

## 13. 의도적으로 **제외**되는 항목

| 항목 | 미루는 시점 |
|------|-------------|
| SNS 포맷 자동 변환 (1:1, 9:16) | Phase 2 |
| 워터마크 합성 | Phase 2 |
| 공유 시트 native bridge | Phase 2 |
| 카톡 알림톡 동의 요청 자동 발송 | Phase 4 |
| 사진 클라우드 업로드 | Phase 3 |
| AI 헤어 시뮬레이션 | 무기한 보류 |

## 14. 리스크 / 미해결 질문

- **카메라 접근 PoC** — Tauri 모바일에서 안정적 동작 여부 (Phase 1 최대 리스크)
- **이미지 처리 성능** — Rust `image` crate 모바일 처리 속도
- **사진 디렉터리 용량** — 사용자별 한도 / 백업 가이드 정책
- **헤어 도메인 옵션값** — 실제 디자이너 인터뷰로 보강 필요

---

**관련 문서**
- 상위 Phase 계획: [phase-1-treatment-chart.md](../phase-1-treatment-chart.md)
- 전체 로드맵: [00-overview.md](../00-overview.md)
- 데이터 접근 추상화 (Phase 0): [phase-0-foundation.md](../phase-0-foundation.md)
