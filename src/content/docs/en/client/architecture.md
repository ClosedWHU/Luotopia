---
title: "Architecture"
description: "Feature-first MVVM and Riverpod"
sidebar:
  order: 2
  label: "Architecture"
---

## Layers
| Layer | Responsibility |
|---|---|
| `presentation` | Pages, widgets and ViewModels or Notifiers coordinate UI state. |
| `domain` | Entities, rules and repository interfaces independent of Flutter UI. |
| `data` | DTOs, mappers and local or remote repositories. |

Startup, routing and the global shell belong in `app/`. See the [project layout](/en/docs/client/project-structure/).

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

## State
Use `Notifier` or `AsyncNotifier` with `autoDispose` for pages and `Provider` or `NotifierProvider` for injection. Use `ref.read` once and `ref.watch` to subscribe during build. See [state management](/en/docs/client/state-management/).

## Network and UI
Dio in `core/api/api_providers.dart` and generated OpenAPI in `core/api_client` use Bearer authentication and refresh on 401. Website requests use `http` and `AppConfig.siteBaseUrl`. Use Material 3 and M3E, shared or feature widgets and `showAppSnackBar*` with `rootScaffoldMessengerKey`.
