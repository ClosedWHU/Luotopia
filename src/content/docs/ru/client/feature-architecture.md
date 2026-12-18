---
title: "Структура модулей Flutter"
description: "Организация по функциям, слои и исключения миграции"
sidebar:
  order: 4
  label: "Правила модулей"
---

Правила основаны на этапах 0 и 1 внутреннего плана стандартизации.

## Целевая структура

```text
lib/
  app/                 # маршруты, оболочка
  core/                # API, config, l10n, theme
  features/
    <feature_name>/
      data/            # Repository, DTO, хранение
      domain/          # сущности, состояние, чистая логика
      presentation/    # pages, widgets, providers
  shared/              # общий UI и утилиты
  toolkit/             # AI Agent
    application/       # tools, catalog, runtime
    credentials/       # providers
    data/              # adapters
    upstream/          # apple_shortcuts
```

## Правила

1. Код модуля помещайте в `features/<name>`. Не оставляйте общую логику только в `features/pages/...`.
2. `presentation` обращается к `data/*_repository.dart` без прямых строк путей API.
3. `domain` не импортирует `package:dio`, `package:openapi`, Flutter Widget.
4. До входа и для Auth используйте `luotopiaBaseDioProvider` (`core/api/luotopia_http.dart`), для бизнес-API — `dioProvider` / OpenAPI (`core/api/api_providers.dart`), для обновлений, скриптов, правовых документов и ссылок — `package:http` + `AppConfig.siteBaseUrl`.
5. Разделяйте `apiBaseUrl` (заменяется через `customServerUrl`) и `siteBaseUrl`.
6. Старайтесь ограничить файл экрана 400 строками. Выделяйте widget или notifier.
7. Для уведомлений используйте [`showAppSnackBar*`](/ru/docs/client/components/) (root messenger).
8. Адаптеры `toolkit/data` могут использовать data и domain модулей. Страницы работают через providers и runtime в `toolkit/application`. Передача кассе идёт через `toolkit/data/payment_checkout_vault.dart`. Не завязывайтесь на другие детали адаптеров. Локальные пакеты в `packages/` отделяют ядро агентов и инструментов от Flutter.

## Миграция

| Путь | Статус |
|---|---|
| `features/forum`, `features/course_review` | Самостоятельные модули |
| `features/course_space` | Отдельный обмен данными курса |
| `features/social` | Подписки, блокировки, сообщения |
| `features/account_center` | Аккаунты и учётные данные |
| `features/dining` | Отдельный модуль с оболочкой `sub_apps/dining` |
| `features/app_update`, `hot_update` | Самостоятельные |
| `features/pages/ai` | Пока в pages, можно выделить позже |
| `features/weather` | Отдельный модуль, используется карточкой кампуса |
| `sub_apps/*` | [Каталог кампуса](/ru/docs/client/campus-sub-apps/) |
| `toolkit/` | AI Agent runtime, application / credentials / data |
| `packages/` | `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_virtual_cli` |

При миграции сохраняйте импорты через перенаправляющий export без массового переименования.

## Совместимость с сервером

- [x] Единый `apiBaseUrl`
- [x] Раздельные Dio для Auth и API без циклов
- [x] Выделены Forum / CourseReview
- [x] Модели Auth domain отделены от data
- [x] Обновления с сайта в обход Dio приложения
- [ ] Выборочная генерация OpenAPI по тегам
- [ ] Остальные интеграции профиля и обложки

## Шаблон

```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # необязательно
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
