---
title: "Flutter 기능별 설계 규칙"
description: "기능 중심 구조, 계층 규칙 및 이전 예외"
sidebar:
  order: 4
  label: "기능별 규칙"
---

내부 설계 표준화 계획 Phase 0/1을 따릅니다. 계획 자체는 공개하지 않습니다.

## 목표 구조

```text
lib/
  app/                 # 라우팅, 셸
  core/                # API 클라이언트, config, l10n, theme…
  features/
    <feature_name>/
      data/            # Repository, DTO 매핑, 로컬 저장
      domain/          # 엔티티, 상태, 순수 로직(Dio/OpenAPI/Widget 제외)
      presentation/    # pages、widgets、providers
  shared/              # 공통 UI·도구
  toolkit/             # AI Agent 도구 런타임
    application/       # 도구 및 catalog 정의, runtime
    credentials/       # 인증 정보 provider
    data/              # 도구 어댑터
    upstream/          # 호스트 연동(apple_shortcuts)
```

## 규칙

1. 서비스 로직은 `features/<name>`에 둡니다. 재사용 로직을 `features/pages/...` 화면 안에만 두지 않습니다.
2. `presentation`에 API 경로를 직접 쓰지 않고 `data/*_repository.dart`를 사용합니다.
3. `domain`은 `package:dio`, `package:openapi`, Flutter widget을 import하지 않습니다.
4. 네트워크
   - 미로그인·인증: `luotopiaBaseDioProvider` (`core/api/luotopia_http.dart`)
   - 서비스: `dioProvider` / OpenAPI (`core/api/api_providers.dart`)
   - 공식 사이트(업데이트, 법률, 관련 링크): `package:http` + `AppConfig.siteBaseUrl`
5. 서비스 `apiBaseUrl`(`customServerUrl`로 변경 가능)과 공식 사이트 `siteBaseUrl`을 분리합니다.
6. 화면 파일은 400줄 미만을 권장합니다. 넘으면 widget / notifier를 분리합니다.
7. SnackBar는 root messenger의 [`showAppSnackBar*`](/ko/docs/client/components/)를 우선합니다.
8. `toolkit/data` 어댑터는 기능의 data / domain을 재사용할 수 있습니다. 화면은 `toolkit/application`의 provider / runtime을 이용하고 결제 인계는 `toolkit/data/payment_checkout_vault.dart`를 통합니다. 그 외에는 어댑터 내부에 의존하지 않습니다. `packages/`의 `luotopia_toolkit_core`, `luotopia_agent_harness` 등에 Flutter와 독립적인 에이전트와 도구 핵심을 둡니다.

## 이전 상태

| 항목 | 상태 |
|---|---|
| `features/forum` | 독립 완료 |
| `features/course_review` | 독립 완료 |
| `features/course_space` | 독립 완료(수업 정보 공유) |
| `features/social` | 독립 완료(팔로우, 차단, DM) |
| `features/account_center` | 독립 완료(계정·인증 정보) |
| `features/dining` | 독립 완료, `sub_apps/dining`은 진입점만 담당 |
| `features/app_update` / `hot_update` | 독립 완료 |
| `features/pages/ai` | 향후 분리 가능 |
| `features/weather` | 독립 완료, 캠퍼스 카드에서 재사용 |
| `sub_apps/*` | 캠퍼스 [기본 경로](/ko/docs/client/campus-sub-apps/) |
| `toolkit/` | AI 에이전트 런타임 (application / credentials / data) |
| `packages/` | `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_virtual_cli` |

이전 시 export 전달로 import를 유지하고 일괄 이름 변경을 피합니다.

## 서버 연동 체크리스트

- [x] `apiBaseUrl` 통일
- [x] Auth Dio 와 서비스 Dio를 분리해 순환 의존 방지
- [x] Forum / CourseReview 분리
- [x] Auth domain models 와 data 분리
- [x] 공식 사이트 업데이트는 서비스 Dio 미사용
- [ ] OpenAPI 태그별 선택 생성
- [ ] 프로필 및 커버 이미지 등 남은 연동

## 새 기능 템플릿

```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # 선택
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
