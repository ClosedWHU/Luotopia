---
title: "환경 설정"
description: "Flutter 설치, 실행, 백엔드 연동"
sidebar:
  order: 1
  label: "환경 설정"
---

## 준비 사항

Flutter 3.x / Dart 3.x, VS Code 또는 Android Studio, 에뮬레이터 또는 실제 기기를 준비합니다.

## 설치 및 실행

> [!IMPORTANT]
> `lib/core/l10n/arb`는 `ClosedWHU/Luotopia-i18n`의 Git 서브모듈입니다. 번역 파일이 누락되지 않도록 `git clone --recurse-submodules`를 사용하거나 복제 후 `git submodule update --init`을 실행하세요.

```bash
cd app
flutter pub get
flutter run
```

### Android 릴리스 빌드

```bash
# Windows：기본 arm64만 지원(대부분의 기기)
build-release.bat
# 모든 ABI：build-release.bat all
```

`--obfuscate`와 디버그 정보 분할을 사용합니다. `flutter clean`이 오래 걸리는 Cargo/fjs 빌드 캐시를 지우지 않도록 `.gitignore`의 `.cargo-target`을 사용합니다.

iOS는 `app/build-ios*.sh`, Windows MSIX는 `pubspec`의 `msix_config` 등 저장소 스크립트를 참고하세요.

### HarmonyOS NEXT

비공식 SDK인 OH Flutter 3.35를 사용합니다. 제약은 `pubspec.yaml`, 절차는 `tool/ohos/BUILD.md`, 진입점은 `tool/ohos/build.ps1` / `tool/ohos/env.ps1`입니다.

## 백엔드 연동

1. 서버를 시작합니다(예: 포트 6262).
2. debug/profile에서는 개발자 모드가 기본으로 켜집니다. 안정 버전은 원격 설정 `developer.channel`에서 허용합니다.
3. 개발자 설정에서 인증과 서비스 API의 URL을 통일합니다. Auth와 OpenAPI 기본 포트가 다를 수 있습니다.
   - Android 에뮬레이터: `http://10.0.2.2:6262`
실제 기기: `http://<PC-LAN-IP>:6262`
4. 필요하면 LAN에서 `:6262/health`를 탐색합니다.

업데이트와 관련 링크는 계속 `https://www.whu.sb`를 사용합니다.

## OpenAPI 클라이언트

`lib/core/api_client`(`dart-dio` + built_value)를 다시 생성하려면 `app/`에서 실행하세요.

```powershell
pwsh tool/generate_openapi_client.ps1
```

1. `go run scripts/export_openapi.go` → `server/openapi.json`
2. openapi-generator → `lib/core/api_client` (`app/openapitools.json`, 7.23.0)
3. `dart pub get` → `build_runner build` → `dart fix` → `dart format`

생성물을 직접 편집하지 말고 적용 전 `dart analyze`를 실행하세요. `lib/`만 추적하고 `.openapi-generator/`, `build/`, `.dart_tool/`, `doc/`, `test/`는 제외합니다. `server/scripts/README.md`의 OpenAPI contract를 참고하세요.

## 자주 묻는 질문

| 문제 | 해결 |
|---|---|
| iOS | `cd ios && pod install` |
| 연결 실패 | 포트, 방화벽, 같은 LAN인지 확인 |
| 401 | 갱신 처리, 서버 시간과 키 확인 |
| Release 업데이트 확인 실패 | [업데이트](/ko/docs/client/updates/)의 prerelease와 공식 API 확인 |

## 관련 항목

[인증](/ko/docs/client/auth/) · [API](/ko/docs/client/api-integration/) · [업데이트](/ko/docs/client/updates/) · [사용자 가이드](/ko/docs/user/)
