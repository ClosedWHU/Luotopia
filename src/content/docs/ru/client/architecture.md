---
title: "Архитектура клиента"
description: "Модули по функциям, MVVM и Riverpod"
sidebar:
  order: 2
  label: "Архитектура клиента"
---

Клиент использует группировку по функциям, облегчённый MVVM и Riverpod для управления состоянием.

## Слои

| Слой | Ответственность |
|---|---|
| `presentation` | Экраны, компоненты, ViewModel/Notifier, только состояние UI |
| `domain` | Сущности, правила и интерфейсы репозиториев, без зависимости от Flutter UI |
| `data` | DTO, Mapper, реализации репозиториев, локальные и сетевые источники |

`app/` объединяет запуск, маршруты и оболочку. См. [структуру каталогов](/ru/docs/client/project-structure/).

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

## [Состояние](/ru/docs/client/state-management/)

- Для экранов — `Notifier` / `AsyncNotifier`, предпочтительно `autoDispose`.
- Внедрение зависимостей — `Provider` / `NotifierProvider`.
- `ref.read` для разового чтения, `ref.watch` для подписки при построении.

## Сеть

- Dio — `core/api/api_providers.dart`, OpenAPI — `core/api_client`.
- Bearer, обновление при 401.
- Статика сайта и Pages Functions — `http` + `AppConfig.siteBaseUrl`.

[API](/ru/docs/client/api-integration/) · [Аутентификация](/ru/docs/client/auth/) · [Обновления](/ru/docs/client/updates/)

## UI

Material 3 (M3E). Общие компоненты размещайте в `shared` или widgets модуля. Глобальные уведомления — `showAppSnackBar*` / `rootScaffoldMessengerKey`.

[Компоненты](/ru/docs/client/components/) · [Правила модулей](/ru/docs/client/feature-architecture/) · [Модули](/ru/docs/client/features/) · [Кампус](/ru/docs/client/campus/) · `app/lib/README.md`
