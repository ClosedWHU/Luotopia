---
title: "Удалённая конфигурация"
description: "Флаги мини-приложений и параметры функций"
sidebar:
  order: 18
  label: "Удалённая конфигурация"
---

`core/cloud_control/` загружает параметры и флаги без выпуска новой версии. Приоритет — `user_id` > `role` > значение флага по умолчанию. Роль можно записать кодом `admin` (группа `permission`) или указать группу явно `beta:cohort_a`.

## Файлы

- `lib/core/cloud_control/` — `cloud_control_api.dart`, `cloud_control_controller.dart`, `cloud_control_cache.dart`, `cloud_control_keys.dart`, `cloud_control_models.dart`, `cloud_control_defaults.dart`, `cloud_control_platform.dart`, `cloud_control_providers.dart`. См. `core/cloud_control/README.md`.
- `lib/core/config/sub_app_config.dart` — ключи через `subAppConfigProvider`.
- Панель администратора — `features/admin/presentation/cloud_control/`.

## Ключи

| Формат | Назначение |
|---|---|
| `subapp.*` | Доступ к мини-приложениям (`subapp.bus`, `subapp.dining`, `subapp.ebike`, `subapp.courseSharing`) |
| `courseSharing.*` | Пример параметров и флагов функции |
| `developer.channel` | Отладка в стабильном выпуске выключена по умолчанию. Панель выдаёт доступ по роли или пользователю без прав администратора для тестировщика |

При недоступности сервера используются локальные значения (`_defaults.dart`).

## Использование

`subAppEnabledProvider(<id>)` (`SubAppIds.*`) определяет видимость. На ohos учитывайте также [`*Safe`](/ru/docs/client/multi-platform/).

[Модули](/ru/docs/client/features/) · [Кампус](/ru/docs/client/campus/)
