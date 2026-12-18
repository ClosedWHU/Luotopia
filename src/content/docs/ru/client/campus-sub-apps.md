---
title: "Каталог мини-приложений"
description: "Структура sub_apps и общие модули"
sidebar:
  order: 12
  label: "Каталог мини-приложений"
---

Пути относительно `app/lib/`.

## Файлы

- `features/pages/campus/presentation/pages/campus_page.dart` — погода, автобус и сетка.
- `features/pages/campus/sub_apps/` — один каталог первого уровня на приложение вместе со вспомогательным кодом.
- `features/campus_bus/` — данные и карточка автобуса вне `sub_apps`.
- `features/pages/campus/README.md` — правила.

## `sub_apps/`

| Каталог | Назначение |
|---|---|
| `timetable/` | Расписание и `course_import/` |
| `score/` | Оценки и ведомость |
| `study_status/` | Ход обучения |
| `empty_classroom/` | Свободные аудитории |
| `seat_reservation/` | Бронь мест в библиотеке |
| `sports_reservation/` | Спортивные площадки |
| `lepao/` | Lepao, история, маршруты и загрузка |
| `luojia_ecard/` | E-карта WebView |
| `water_control/` | Код воды |
| `school_net/` | Сеть кампуса |
| `medical_service/` | Отчёты больницы и обновляемые скрипты |
| `calendar/` | Календарь |
| `email/` | Почта WHU |
| `messages/` | Сообщения |
| `bus/` | Полный экран автобуса |
| `zhihui_luojia/` | Smart Luojia WebView |
| `library/` | Выдачи OPAC и сроки возврата |
| `vpn/` | aTrust VPN (`flutter_sangfor_atrust`, `flutter_sangfor` только для внутреннего HTTP-прокси) |
| `water_electric_fee/` | Оплата воды и электричества |
| `campus_map/` | Карта кампуса |
| `major_info/` | Специальности и учебные планы |
| `dining/` | Столовые, данные и domain в `features/dining/` |
| `chaoxing/` | Chaoxing, занятия, отметки и видео |
| `cs_eban/` | CS Yiban, награды |
| `cg/` | Xiji, лабораторные работы и курсы |
| `ebike/` | Электровелосипеды Zhiyin / Mango |

Идентификаторы и порядок определяют `gridApps` в `campus_page.dart` и настройки пользователя. Создавайте только нужные слои.

- `presentation/` — экраны, компоненты и ViewModel. Для простого экрана достаточно одного слоя.
- `domain/` — модели, сценарии, интерфейсы репозиториев.
- `data/` — сервисы, адаптеры, источники данных и реализации репозиториев.

## Общий код

Мини-приложения могут зависеть от следующих модулей. Обратная зависимость запрещена.

- `features/whu_auth/`, `features/luotopia_auth/`
- `features/hot_update/`, `features/components/wallpaper/`
- `shared/presentation/widgets/app_web_view_page.dart`
- `shared/domain/`, `shared/data/` (события, занятия)

## Миграция

| Старый путь | Новый путь |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## Новое приложение

1. Реализуйте функцию в `sub_apps/<name>/`.
2. Добавьте пункт в `gridApps` (`campus_page.dart`).
3. Зарегистрируйте маршрут в `app_route_paths.dart` + `campus_*_routes`. Сохраняйте совместимость глубоких ссылок и обновляйте импорты.
4. Для обновляемых скриптов синхронизируйте `ParserNames` и [манифест сайта](/ru/docs/client/updates/).

[Кампус](/ru/docs/client/campus/) · [Модули](/ru/docs/client/features/)
