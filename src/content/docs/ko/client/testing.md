---
title: "테스트"
description: "Flutter 테스트 규칙과 주요 디렉터리"
sidebar:
  order: 16
  label: "테스트"
---

## 명령어

```bash
cd app
flutter test
# 대상 지정 예
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Flutter UI 의존성으로 `dart test`가 실패할 수 있어 `flutter test`를 권장합니다.

## 권장 사항

| 유형 | 대상 |
|---|---|
| 단위 | domain 규칙, 순수 Dart 변환, GPA, 버전 비교 |
| Widget | 로딩, 비어 있음, 오류 등 주요 화면 상태 |
| 통합 | 선택 사항. 네트워크 모킹. `integration_test/`에 smoke, AI stream, voice 포함 |

- ViewModel / Notifier는 `ProviderContainer`로 테스트하고 `whu_auth`와 Dio는 모킹합니다.
- 생성된 `api_client` 구현 세부 사항은 보통 따로 테스트하지 않습니다.
- `AppLoadingIndicator` 등 반복 애니메이션으로 `pumpAndSettle`이 끝나지 않을 때는 `pump`와 시간 제한 또는 모킹을 사용합니다.

## 기존 테스트

| 경로 | 대상 |
|---|---|
| `test/features/hot_update/` | manifest 서명 / canonical JSON |
| `test/features/app_update/` | 버전 비교 |
| `test/features/campus/` | 격자 제외 및 레이아웃 |
| `test/features/item_detail/` | 일정과 애니메이션 |

## 관련 항목

[상태 관리](/ko/docs/client/state-management/) · [설계](/ko/docs/client/architecture/) · [업데이트](/ko/docs/client/updates/)
