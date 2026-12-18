---
title: "Карта модулей"
description: "Реализованные и планируемые функции"
sidebar:
  order: 14
  label: "Модули"
---

Основной источник — `app/README.md`.

## Доступные функции

| Путь | Функция |
|---|---|
| `pages/campus/sub_apps/timetable`, сетка главной | Расписание WHU, WakeUp и редактор |
| `sub_apps/score` | Оценки |
| `sub_apps/study_status` | Ход обучения |
| `sub_apps/empty_classroom` | Аудитории |
| `sub_apps/seat_reservation` | Бронь мест |
| `sub_apps/sports_reservation` | Спортивные площадки |
| `luojia_ecard`, `ecard_paycode` | E-карта и код оплаты |
| `campus_bus` + `sub_apps/bus`, `campus_page` | Автобус, карточка или значок |
| `sub_apps/medical_service` | Больница и обновляемые скрипты medical |
| `sub_apps/school_net` | Сеть и оплата |
| `sub_apps/water_control` | Код воды |
| `sub_apps/water_electric_fee` | Вода и электричество |
| `sub_apps/email`, `messages` | Почта и сообщения |
| `sub_apps/zhihui_luojia` | Smart Luojia |
| `sub_apps/calendar` | Календарь |
| `sub_apps/campus_map` | Карта, векторный и спутниковый слои, POI, автобусы и велосипеды |
| `sub_apps/major_info` | Специальности и программы |
| `sub_apps/library` | Книги OPAC и сроки |
| `sub_apps/chaoxing` | Chaoxing, занятия, отметки и видео |
| `sub_apps/cs_eban` | CS Yiban, награды |
| `sub_apps/cg` | Xiji, лабораторные работы и курсы |
| `sub_apps/ebike` | Электровелосипеды Zhiyin / Mango |
| `features/dining` + `sub_apps/dining` | Столовые |
| `features/weather` | Погода |
| `pages/list`, `item_editor`, `item_detail` | Списки, события и напоминания |
| `pages/ai` + настройки ИИ | Чаты ИИ и распознавание речи ASR |
| `pages/ai` + `lib/toolkit` | ИИ, оплата воды, электричества и сети через кассу |
| `features/course_space` | Совместная работа группы курса |
| `features/social` | Подписки, блокировки и личные сообщения |
| `features/account_center` | Адаптеры аккаунтов и учётных данных |
| `sub_apps/vpn` (`flutter_sangfor_atrust`) | aTrust VPN |
| Страницы настроек | Обои и тема |
| `features/app_update` → `GET /api/releases/latest` | Обновления пакетов |
| `features/hot_update` → `/hot-update/manifest.json` | Обновления парсеров JS |
| `core/cloud_control` + `core/config/sub_app_config.dart` | Флаги функций и мини-приложений |

## В разработке

| Функция | Статус |
|---|---|
| Форум | Сервер `forum`, клиент `features/forum/` (список, записи, уведомления, свои публикации, управление. Включите скрытую вкладку в настройках навигации) |
| Вольное посещение | Отдельного входа нет. Обмен информацией и общий каталог ещё развиваются |

Для новых сервисов кампуса реализуйте вход, маршрут, страницу, данные и обработку ошибок вместе.

[Кампус](/ru/docs/client/campus/) · [Обновления](/ru/docs/client/updates/) · [Каталоги](/ru/docs/client/project-structure/) · [Руководство](/ru/docs/user/)
