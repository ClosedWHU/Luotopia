---
title: "Разработка клиента"
description: "Документация приложения Flutter"
sidebar:
  order: 0
  label: "Обзор"
---

Кроссплатформенный клиент на Flutter (Riverpod, Material 3, go_router) находится в каталоге `app/` монорепозитория. Порядок чтения указан в боковом меню.

| Задача | Разделы |
|---|---|
| Среда и сервер | [Настройка](/ru/docs/client/setup/) |
| Структура | [Архитектура](/ru/docs/client/architecture/) · [Каталоги](/ru/docs/client/project-structure/) · [Правила модулей](/ru/docs/client/feature-architecture/) |
| UI | [Состояние](/ru/docs/client/state-management/) · [Компоненты](/ru/docs/client/components/) · [Платформы](/ru/docs/client/multi-platform/) |
| API | [Вход](/ru/docs/client/auth/) · [API](/ru/docs/client/api-integration/) |
| Кампус | [Разработка](/ru/docs/client/campus/) · [WHU](/ru/docs/client/campus-whu-auth/) · [Мини-приложения](/ru/docs/client/campus-sub-apps/) · [WebView](/ru/docs/client/webview/) |
| Функции | [Модули](/ru/docs/client/features/) · [Обновления](/ru/docs/client/updates/) · [Удалённая конфигурация](/ru/docs/client/cloud-control/) · [SDUI](/ru/docs/client/sdui/) |
| Проверка | [Тесты](/ru/docs/client/testing/) · [Миграция](/ru/docs/client/removed-and-migrated/) |

[Руководство пользователя](/ru/docs/user/)

## Обязательные правила

- Material 3, M3E loading, SnackBar через `showAppSnackBar*`.
- API использует `Authorization: Bearer`, без подписи запросов HMAC.
- Сеансы WHU остаются на устройстве (`whu_auth`).
- Клиент получает погоду напрямую от поставщика.
- Приложение и скрипты обновляются через `www.whu.sb`, а не через `system/update`.
- [Слои и миграция модулей](/ru/docs/client/feature-architecture/).

Открытая документация описывает контракты и границы модулей. Детали сторонних протоколов и ключи не публикуются.
