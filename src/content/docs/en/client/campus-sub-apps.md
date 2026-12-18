---
title: "Campus app directory"
description: "Service folders, shared code and migration paths"
sidebar:
  order: 12
  label: "Campus app directory"
---

## Layout
Paths start at `app/lib/`. In `features/pages/campus/`, see the README, `presentation/pages/campus_page.dart` for the grid and previews and `sub_apps/` for services. Bus data and cards live in `features/campus_bus/`. Use one directory per real service and nest helpers inside it.

## sub_apps
| Directory | Service |
|---|---|
| `timetable/` | Timetables, editing, WakeUp and `course_import/` |
| `score/` | Grades and transcripts |
| `study_status/` | Academic progress |
| `empty_classroom/` | Free classrooms |
| `seat_reservation/` | Library seats |
| `sports_reservation/` | Sports venues |
| `lepao/` | Lepao history, routes and uploads |
| `luojia_ecard/` | E-card WebView |
| `water_control/` | Water dispenser code |
| `school_net/` | Campus network and billing |
| `medical_service/` | Hospital reports and updatable parsers |
| `calendar/` | Academic calendar |
| `email/` | Campus email |
| `messages/` | Messages |
| `bus/` | Full bus page |
| `zhihui_luojia/` | Smart Luojia WebView |
| `library/` | OPAC loans and due dates |
| `vpn/` | aTrust via `flutter_sangfor_atrust`, `flutter_sangfor` only proxies in-app HTTP |
| `water_electric_fee/` | Utilities and payments |
| `campus_map/` | Vector and satellite maps, POIs, buses and bikes |
| `major_info/` | Programs and curricula |
| `dining/` | Dining entry backed by `features/dining/` |
| `chaoxing/` | Chaoxing courses, attendance and video |
| `cs_eban/` | CS Yiban awards |
| `cg/` | Xiji courses and labs |
| `ebike/` | Zhiyin and Mango bikes |

`gridApps` and layout preferences determine order and IDs. Add layers only as needed. Pages, widgets and ViewModels belong in presentation, models and repository contracts in domain, services, adapters and implementations in data.

## Shared code
Reuse `features/whu_auth/`, `features/luotopia_auth/`, `features/hot_update/`, `features/components/wallpaper/`, `shared/presentation/widgets/app_web_view_page.dart`, `shared/domain/` and `shared/data/`. Shared code must never depend on specific apps.

## Migration
| Old | New |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## Adding a service
Implement `sub_apps/<name>/`, add a grid entry and register `app_route_paths.dart` and `campus_*_routes`. Update imports and preserve deep links. For remote parsers update `ParserNames` and the [website manifest](/en/docs/client/updates/).
