---
title: "Тестирование"
description: "Проверки Flutter и каталоги тестов"
sidebar:
  order: 16
  label: "Тестирование"
---

## Команды

```bash
cd app
flutter test
# Примеры выборочного запуска
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Предпочитайте `flutter test`. `dart test` может не загрузить зависимости Flutter UI.

| Уровень | Покрытие |
|---|---|
| Модульные | Правила domain, преобразования Dart, GPA, сравнение версий |
| Widget | Загрузка, пустой экран, ошибки |
| Интеграционные | По необходимости, с имитацией сети. `integration_test/` — smoke, AI stream, voice |

- Для ViewModel и Notifier используйте `ProviderContainer`, для `whu_auth` и Dio используйте моки вместо реальной сети.
- Обычно детали сгенерированного `api_client` не тестируют отдельно.
- При непрерывной анимации вроде `AppLoadingIndicator`, `pumpAndSettle` может не завершиться. Используйте `pump` с таймаутом или мок.

## Примеры

| Каталог | Проверка |
|---|---|
| `test/features/hot_update/` | Подпись манифеста и канонический JSON |
| `test/features/app_update/` | Сравнение версий |
| `test/features/campus/` | Исключения из сетки и настройки вида |
| `test/features/item_detail/` | События и анимации |

[Состояние](/ru/docs/client/state-management/) · [Архитектура](/ru/docs/client/architecture/) · [Обновления](/ru/docs/client/updates/)
