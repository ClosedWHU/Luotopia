---
title: "원격 설정"
description: "core/cloud_control을 통한 미니 앱 전환과 매개변수 배포"
sidebar:
  order: 18
  label: "원격 설정"
---

새 버전 없이 기능이나 값을 변경합니다. `core/cloud_control/`이 설정을 받아 `user_id`, `role`, 플래그 기본값 순으로 적용합니다. 역할은 `permission` 그룹의 `admin` 같은 단독 코드나 `beta:cohort_a` 같은 그룹 지정 방식으로 매칭합니다.

## 파일

- `lib/core/cloud_control/`: `cloud_control_api.dart`, `cloud_control_controller.dart`, `cloud_control_cache.dart`, `cloud_control_keys.dart`, `cloud_control_models.dart`, `cloud_control_defaults.dart`, `cloud_control_platform.dart`, `cloud_control_providers.dart` (`core/cloud_control/README.md`)
- `lib/core/config/sub_app_config.dart` → `subAppConfigProvider`
- 관리 화면: `features/admin/presentation/cloud_control/`

## 키

| 키 | 용도 |
|---|---|
| `subapp.*` | 교내 미니 앱 표시 (`subapp.bus`, `subapp.dining`, `subapp.ebike`, `subapp.courseSharing`) |
| `courseSharing.*` | 기능과 매개변수 예 |
| `developer.channel` | 안정 버전 개발자 도구. 기본 비활성화. 관리자로 승격하지 않고 역할이나 사용자별로 허용 가능 |

기본값은 서버에서 배포하며 연결할 수 없으면 기기의 `_defaults.dart`를 사용합니다.

## 사용법

`subAppEnabledProvider(<id>)`와 `SubAppIds.*`로 표시를 결정합니다. ohos는 [`*Safe`](/ko/docs/client/multi-platform/)도 확인합니다.

## 관련 항목

[기능 목록](/ko/docs/client/features/) · [캠퍼스](/ko/docs/client/campus/)
