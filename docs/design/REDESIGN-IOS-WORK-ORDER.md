# [작업지시서] Playful Mint+Peach — iOS 배포 적용

> 선행: `docs/design/REDESIGN-WORK-ORDER.md` (웹/React 리디자인 완료)
> 대상 빌드: iOS App Store v2.0.0 (현재 1.0.1, App ID `6758295623`)
> 작성일: 2026-05-12

---

## 1. 배경

React 프론트엔드는 Tauri WKWebView로 그대로 동작하므로, 디자인 적용은 사실상 끝났다.
다만 iOS는 네이티브 셸이 **WebView 외곽 영역(스플래시, 상태바, 오버스크롤 시 보이는 배경 등)** 을
별도로 그리기 때문에 아래 세 가지를 추가로 손봐야 출시 가능한 톤이 완성된다.

1. **LaunchScreen 배경색** — 현재 `systemBackgroundColor`(흰색/시스템) → Playful `#F2FBF6`
2. **`<meta name="theme-color">`** — iOS Safari/PWA 모드 상태바 톤 보정용
3. **버전 메타데이터 일괄 2.0.0** — `package.json` / `Cargo.toml` / `tauri.conf.json` / `Info.plist`

> **버전 정책**: 디자인 시스템 전면 교체(Glass-morphism → Playful Mint+Peach)는 사용자 경험상
> 사실상 새 앱 수준의 변경이므로, SemVer 기준 **MAJOR**를 올린다. 즉 `1.0.1` → `2.0.0`.
> App Store "What's New"에서도 "v2.0 — 새 디자인"으로 강조 가능.

---

## 2. 변경 항목

### 2.1 `index.html` — theme-color 메타 추가
- `<meta name="theme-color" content="#F2FBF6" />` 추가
- 다크모드 대응: `media="(prefers-color-scheme: dark)"` 변종 추가

### 2.2 `src-tauri/gen/apple/LaunchScreen.storyboard`
- view `backgroundColor`를 `systemBackgroundColor`(흰색) → `#F2FBF6` 커스텀 컬러로 변경
- 다크 모드는 일단 라이트 톤으로 통일(기존 출시 버전도 라이트 톤 유지하던 패턴)

> **주의**: `src-tauri/gen/apple/` 디렉터리는 `tauri ios init`이 생성한 파일이지만, **재생성하면 덮어쓰이는 위험**이 있다. 출시 빌드 직전에 한 번 더 검증한다.

### 2.3 버전 일괄 업데이트 (1.0.1 → 2.0.0)
- `package.json`
- `src-tauri/Cargo.toml`
- `src-tauri/tauri.conf.json`
- `src-tauri/gen/apple/sisters-salon-reservation-app_iOS/Info.plist`
  - `CFBundleShortVersionString` → `2.0.0`
  - `CFBundleVersion` → `2.0.0`

---

## 3. 빌드 및 배포 절차 (사용자 macOS 환경)

```bash
# 1. 워킹 트리 깨끗한 상태에서 시작
cd /Users/minam.cho/workspaces/study/_side-projects/sisters-salon-reservation-app
git status

# 2. 의존성 확인 (이미 설치돼 있으면 스킵)
npm install

# 3. 웹 자산 사전 빌드 점검 (선택)
npm run build

# 4. iOS 시뮬레이터에서 시각 확인 (디자인 변경분 검수)
npm run tauri ios dev

# 5. 디바이스 테스트 통과 후 릴리즈 빌드 (TestFlight용)
npm run tauri ios build --release
# (nvm 사용자는 CLAUDE.md §"iOS Xcode 빌드 설정" 참조)

# 6. Xcode → Product → Archive → Distribute App → TestFlight
#    혹은 Transporter로 IPA 업로드
```

### 3.1 사전 점검 체크
- [ ] Xcode가 최신 (iOS 17 SDK 이상)
- [ ] Apple Developer 인증서 / Provisioning Profile 유효
- [ ] `tauri.conf.json` 의 `developmentTeam: W96LW7FRSD` 일치
- [ ] App Store Connect에 v2.0.0 빌드 슬롯 생성

### 3.2 시뮬레이터 시각 검수 체크리스트
- [ ] 스플래시 → 첫 화면 진입 시 흰색 플래시 없음 (배경이 `#F2FBF6` 로 연속)
- [ ] 상태바 글자(시간/배터리)가 가독성 있음 (라이트 배경 + 검은 글자)
- [ ] 하단 탭바: ink 캡슐 + 활성 탭 mint 캡슐로 렌더
- [ ] 모달(예약 등록) 슬라이드업이 자연스러움
- [ ] Face ID 잠금 화면 톤이 새 디자인과 어긋나지 않음
- [ ] 가로 스크롤/바운스 없음 (main.tsx의 기존 가드 정상 동작)
- [ ] iPad 화면(태블릿 레이아웃)도 점검

---

## 4. 알려진 위험 및 회피

1. **`src-tauri/gen/apple/` 가 .gitignore 되어 있을 가능성**
   → 그렇다면 LaunchScreen 변경은 빌드 시 매번 다시 패치해야 함. 빌드 스크립트에 후처리 추가하거나, 별도 템플릿으로 관리.
2. **Xcode가 nvm 환경에서 `npm: command not found`**
   → CLAUDE.md §"iOS Xcode 빌드 설정 (nvm 사용자)" 참조하여 Build Phases에 nvm PATH 로딩 추가.
3. **App Store 심사 시 디자인 변경에 대한 별도 설명 필요 없음**
   → 동일 App ID(`6758295623`) 내 버전 업데이트로 처리.

---

## 5. 작업 순서 (이 세션 내)

1. ✅ 작업지시서 작성 (본 문서)
2. ✅ `index.html` theme-color 메타 추가
3. ✅ `LaunchScreen.storyboard` 배경색 변경
4. ✅ 4개 파일 버전 2.0.0로 일괄 업데이트

---

## 6. 완료 기준 (DoD)

- [x] `<meta name="theme-color" content="#F2FBF6">` 가 `index.html`에 존재
- [x] `LaunchScreen.storyboard` 배경이 mint-tinted off-white로 변경됨 (`#F2FBF6`, sRGB)
- [x] 4개 파일의 버전이 모두 `2.0.0`로 일치
  - [x] `package.json`
  - [x] `src-tauri/Cargo.toml`
  - [x] `src-tauri/tauri.conf.json`
  - [x] `src-tauri/gen/apple/sisters-salon-reservation-app_iOS/Info.plist`
- [ ] (사용자 머신) `npm run tauri ios dev` 시뮬레이터에서 디자인 시각 통과
- [ ] (사용자 머신) `npm run tauri ios build --release` 아카이브 성공
- [ ] App Store Connect에 2.0.0 빌드 업로드 후 TestFlight 내부 테스트 통과
