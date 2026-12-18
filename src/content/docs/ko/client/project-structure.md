---
title: "디렉터리 구조"
description: "app/의 역할, app/lib 계층과 의존 방향"
sidebar:
  order: 3
  label: "디렉터리 구조"
---

`app/lib/` → `app/lib/README.md`

## app/lib/

```text
app/lib/
├── main.dart
├── app/              # 시작, 라우팅, Shell, 조립
├── core/             # 서비스와 독립된 인프라
├── features/         # 기능별 분리(화면, 계정, 날씨 등)
├── shared/           # 공유 도메인 모델과 UI
└── toolkit/          # AI Agent 도구 런타임（application / credentials / data / upstream）
```

- `toolkit/data/`: 도구 어댑터 (`payment_checkout_vault.dart`, `water_electric_adapters.dart`, `school_net_adapters.dart`)
- `toolkit/application/`: 도구 및 카탈로그 정의
- `toolkit/credentials/`: 인증 정보 provider
- `toolkit/upstream/`: 호스트 연동 (`apple_shortcuts/`)

## app/

| 디렉터리 | 용도 | 경로 제약 |
|---|---|---|
| `lib/` | 앱 코드 | — |
| `test/`, `integration_test/` | 단위, Widget, 통합 테스트 | `lib/`와 구조가 일치하지 않을 수 있음. `app/DEVELOPMENT.md`의 테스트 배치에서 찾기 규칙 확인 |
| `tool/` | 개발자가 로컬에서 사용하는 빌드, 생성, 초기화, 패치, 커밋 전 검증 | `tool/ohos/` HarmonyOS, `tool/luotopia_lints/` lint, `tool/reference/` 참고 바이너리, `tool/oneoff/` 일회용(README 외에는 Git 제외) |
| `scripts/` | CI에서 실행. 커버리지 병합·필터링, Runner 공간 확보, Windows 빌드 전 패치와 스테이징 | 이동 전 `app/.github/workflows/pr-ci.yml`과 홈페이지의 `app-release.yml` 수정 |
| `packaging/` | 데스크톱 배포 템플릿 및 스크립트 (`winget/`, `scoop/`, `aur/`, `linux/`, deb / AppImage / Flatpak / .desktop) | 선언형 데이터 위주이므로 `tool/`과 분리. 참조 위치: `app-release.yml`, `test/app/aur_packaging_test.dart`, `packaging/aur/render.sh`. `packaging/README.md` |
| `fastlane/` | Apple Match, `apple_build` / `apple_upload` / `apple_distribute` / `apple_status` | CI는 기본 경로에서 `bundle exec fastlane <lane>` 실행. `fastlane/lib/apple_release.rb`의 `ROOT`는 `__dir__`의 두 단계 위. `fastlane/README.md` |
| `native/` | Rust `key_obfuscator` | `tool/build_key_obfuscator.*` 로 OS별 사전 빌드 |
| `packages/` | `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_core`, `luotopia_toolkit_virtual_cli` | `pubspec.yaml` 의 path 의존성 |
| `assets/` | 런타임 자산과 오프라인 기본값 `assets/config/feature_defaults.json` | `tool/check_sub_app_gates.*` 및 커밋 전 훅으로 미니 앱 기본값 검증 |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | OS별 프로젝트 | `ohos/README.md` |
| `.github/` | `flutter-ci`, `pr-ci`, `prebuilt-natives-trigger`, `semgrep-reaper` | Apple·데스크톱을 포함한 배포 처리는 홈페이지 저장소에 위치 |
| `.githooks/` | `pre-commit` 에서 미니 앱 설정을 검증하고 스테이징된 Dart에 `dart fix` + `dart format` | `tool/bootstrap_workspace.*` → `core.hooksPath`. CI에서도 재검증 |
| `docs/` | relay, 위젯 지원표 등 | 문서 사이트 `../docs`와 별개 |

`lib/core/l10n/arb`는 Weblate로 관리하는 별도 서브모듈 [Luotopia-i18n](https://github.com/ClosedWHU/Luotopia-i18n)입니다. 문구는 해당 모듈에서 수정해 따로 커밋한 뒤 `tool/flutter_l10n.sh`(`flutter gen-l10n`)로 `lib/core/l10n/generated/`를 다시 생성합니다.

루트 설정: `pubspec.yaml` (`msix_config`), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, `Gemfile` + `.ruby-version` (fastlane / CocoaPods), `.gitmodules`, `.gitattributes` (`* text=auto eol=lf`).

## core/

테마, l10n, 저장소, 통신, 설정, OS 대응, `AppIcons` 등을 둡니다. 시간표나 일정 규칙, 화면 전용 UI는 두지 않습니다.

## features/

| 위치 | 내용 |
|---|---|
| `features/pages/` | home, list, campus, settings, ai, weather… |
| `features/luotopia_auth/` | Luotopia 계정 |
| `features/whu_auth/` | WHU 학사 인증 |
| `features/weather/` | 날씨(외부 직접 연결) |
| `features/campus_bus/` | 버스 데이터와 카드 |
| `features/app_update/` | 앱 업데이트 확인 (Pages Function) |
| `features/hot_update/` | 스크립트 업데이트 (manifest + Ed25519) |
| `features/forum/`, `course_review/`, `course_space/`, `social/`, `dining/` | 기타 독립 기능 |
| `features/account_center/` | 다중 계정과 인증 정보 통합 |
| `features/ecard_paycode/` | E 카드 결제 코드 |

화면별로 `presentation` / `domain` / `data`를 필요할 때만 만들고 빈 계층을 만들지 않습니다. `features/pages/campus/sub_apps/<name>/`은 진입점과 일대일로 대응합니다.

## shared/

공통 엔티티, 저장소 인터페이스, 값 객체와 재사용 가능한 서비스 컴포넌트를 둡니다. 시작 처리나 화면 전체 Scaffold는 포함하지 않습니다.

## 의존 방향

```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

`domain`은 `presentation`이나 `data`에 의존하면 안 됩니다. 기능 간 결합을 줄이고 공통 처리는 `shared/`에 둡니다.

## 라우팅

`app/lib/app/router/app_route_paths.dart`에 경로 상수를 정의하고 `campus_*_routes`, `settings_*_routes`에서 따로 등록합니다.

## 관련 항목

[설계](/ko/docs/client/architecture/) · [기능 목록](/ko/docs/client/features/)
