# Phase 0: 기반 정비

## 목표

이후 Phase에서 진행될 클라우드 동기화 · 웹 빌드 · 플랫폼 확장에 대비한 **코드 구조와 빌드 설정 정리**. 사용자에게 보이는 변화는 없지만, Phase 1 이후의 확장성을 보장한다.

## 배경

- 현재 모든 React 컴포넌트가 Tauri `invoke('command_name', ...)`를 직접 호출
- Supabase 도입 시 모든 컴포넌트 수정 필요해지므로 추상화 레이어 선행 필수
- 빌드 설정에 macOS / Windows / Linux 데스크탑 타깃이 남아있어 유지보수 부담
- iOS · Android · Web(추후) 3종 플랫폼으로 최소화 결정

## 작업 목록

### 1. 데이터 접근 추상화 레이어 (Frontend)

- [ ] `src/lib/dataSource/` 디렉터리 생성
- [ ] `DataSource` 인터페이스 정의 (모든 도메인 메서드)
- [ ] `TauriDataSource` 구현체 작성 (기존 invoke 호출 래핑)
- [ ] `factory.ts`로 환경별 인스턴스 분기 준비
- [ ] 기존 `src/lib/tauri.ts` 호출부 일괄 리팩토링
- [ ] 컴포넌트가 `dataSource.xxx()`만 호출하도록 통일

#### 설계 초안

```typescript
// src/lib/dataSource/index.ts
export interface DataSource {
  // 예약
  getReservations(date?: string): Promise<Reservation[]>;
  createReservation(input: CreateReservationInput): Promise<Reservation>;
  // 고객
  getCustomers(): Promise<Customer[]>;
  createCustomer(input: CreateCustomerInput): Promise<Customer>;
  // 디자이너 / 통계 / 영업시간 / 휴일 / 백업 / 보안
  // ...
}

// src/lib/dataSource/tauri.ts
export class TauriDataSource implements DataSource {
  async getReservations(date?: string) {
    return invoke<Reservation[]>('get_reservations', { date });
  }
  // ...
}

// src/lib/dataSource/factory.ts
export const dataSource: DataSource = new TauriDataSource();
// 추후 환경에 따라 SupabaseDataSource로 교체 가능
```

### 2. Rust Repository 패턴 (선택 / 보류)

- [ ] 현재 커맨드 구조 평가
- [ ] 1인 개발자 리소스 고려 시 과한 추상화면 보류
- [ ] 현재 권고: **보류**. 동기화 도입 시점에 재검토

### 3. 플랫폼 축소

- [ ] `src-tauri/tauri.conf.json`에서 desktop 타깃 정리
- [ ] `src-tauri/Cargo.toml`에서 desktop-only 의존성 제거
  - `objc` (macOS), `windows` (Windows), `libc` 점검
  - `[target.'cfg(target_os = "macos")']` / `[target.'cfg(target_os = "windows")']` 블록 제거
- [ ] `package.json` 스크립트 정리
  - `tauri:build:mac` 제거
  - 데스크탑 빌드 관련 스크립트 일괄 제거
- [ ] CI/CD 워크플로우(있다면) 데스크탑 빌드 작업 제거

### 4. 문서 정비

- [ ] `CLAUDE.md` 지원 플랫폼 섹션 업데이트 (iOS / Android만)
- [ ] `README.md` 플랫폼 목록 업데이트
- [ ] 기존 `docs/specs/00-overview.md`와 정합성 확인
- [ ] 본 phases 폴더 문서 정합성 검증

## 의도적으로 **제외**되는 작업

| 항목 | 미루는 시점 |
|------|-------------|
| Supabase 프로젝트 생성 | Phase 3 직전 |
| Supabase Auth 도입 | Phase 3 직전 |
| 테이블 `user_id` / `synced_at` 컬럼 추가 | Phase 3 (일괄 마이그레이션) |
| 동기화 엔진 구현 | Phase 3 |
| Web 빌드 파이프라인 | Phase 5+ |

## 완료 조건 (DoD)

- 모든 React 컴포넌트가 Tauri `invoke`를 직접 호출하지 않음
- iOS / Android 빌드만 가능한 상태로 정리됨
- 데스크탑 빌드 명령은 의도적으로 제거됨
- 기존 기능 회귀 없음 (수동 테스트로 검증)

## 리스크

- **리팩토링 중 회귀**: 호출부가 많아 누락 시 런타임 에러 → TypeScript 컴파일 + 수동 화면별 테스트로 차단
- **추상화 설계 부족**: Phase 3 동기화 단계에서 재설계 가능성 → 최소한 비동기 / 에러 / 인자 형태는 통일

## 산출물

- `src/lib/dataSource/` 신규 모듈
- 업데이트된 `tauri.conf.json`, `Cargo.toml`, `package.json`
- 업데이트된 `CLAUDE.md`, `README.md`

## 다음 Phase 진입 조건

- Phase 0 DoD 완료
- 기존 기능 회귀 테스트 통과
- 시술 차트 SPEC 초안 준비 완료 (Phase 1 시작 직전)
