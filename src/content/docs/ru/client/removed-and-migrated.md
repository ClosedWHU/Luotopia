---
title: "Удалённые функции и миграция"
description: "Устаревшие протоколы, каталоги и поведение клиента"
sidebar:
  order: 17
  label: "Миграция"
---

Для нового клиентского кода используйте текущие правила, а не старые ветки.

## HMAC

| Раньше | Теперь |
|---|---|
| `X-Api-Sign`, `X-Api-Ts`, `api_secret` | HTTPS + `Authorization: Bearer <token>` |

Общей HMAC-подписи тела больше нет. Индивидуальные `X-Api-Key` / `X-Api-Secret` служат интеграциям с ограниченными правами.

## Каталоги кампуса

Часть экранов и импорт занятий перенесены в `features/pages/campus/sub_apps/`. [Таблица миграции](/ru/docs/client/campus-sub-apps/#миграция). Используйте `sub_apps/timetable/course_import/` вместо отдельного `sub_apps/course_import/`.

## Каналы

Сборки release/stable не исключают предварительные версии автоматически. Решает `receivePrereleaseUpdates` (по умолчанию включён). [Обновления](/ru/docs/client/updates/)

## Ограничения

Не полагайтесь на недокументированные API, флаги отладки, имена мостов WebView и старые импорты, даже если есть переходный export. Не отправляйте cookie WHU в API Luotopia.

[Аккаунты](/ru/docs/client/auth/) · [API](/ru/docs/client/api-integration/)
