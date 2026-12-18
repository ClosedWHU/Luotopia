---
title: "아키텍처 개요"
description: "feature-first, MVVM, Riverpod"
sidebar:
  order: 2
  label: "아키텍처 개요"
---

기능 중심의 경량 MVVM과 Riverpod를 사용합니다.

## 계층

| 계층 | 역할 |
|---|---|
| `presentation` | 화면, 컴포넌트, ViewModel/Notifier. UI 상태만 조정 |
| `domain` | 엔티티, 규칙, 저장소 인터페이스. Flutter UI와 독립 |
| `data` | DTO, Mapper, 로컬·네트워크 저장소 구현 |

시작, 라우팅, 공통 Shell은 `app/`에서 조립합니다.

## [디렉터리 구조](/ko/docs/client/project-structure/)

```mermaid
flowchart TB
  UI[presentation / pages]
  VM[Notifier / ViewModel]
  DOM[domain]
  DATA[data]
  CORE[core]
  UI --> VM
  VM --> DOM
  DATA --> DOM
  VM --> DATA
  UI --> CORE
```

## [상태 관리](/ko/docs/client/state-management/)

화면에는 `Notifier` / `AsyncNotifier`와 `autoDispose`, 의존성 주입에는 `Provider` / `NotifierProvider`를 사용합니다. 일회성 읽기는 `ref.read`, 빌드 중 구독은 `ref.watch`입니다.

## 네트워크

- Dio: `core/api/api_providers.dart`
- OpenAPI: `core/api_client`
- Bearer + 401 시 갱신
- 공식 사이트 정적 파일·Pages Function: `http` + `AppConfig.siteBaseUrl`

[API](/ko/docs/client/api-integration/) · [인증](/ko/docs/client/auth/) · [업데이트](/ko/docs/client/updates/)

## UI

Material 3와 M3E를 사용합니다. 공통 요소는 `shared` 또는 기능 내 widgets, 전역 SnackBar는 `showAppSnackBar*` / `rootScaffoldMessengerKey`를 사용합니다.

## 관련 항목

[UI](/ko/docs/client/components/) · [기능별 규칙](/ko/docs/client/feature-architecture/) · [기능 목록](/ko/docs/client/features/) · [캠퍼스](/ko/docs/client/campus/) · `app/lib/README.md`
