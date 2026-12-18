---
title: "Feature map"
description: "Available services and work in progress"
sidebar:
  order: 14
  label: "Feature map"
---

## Campus
See `app/README.md` and the [directory](/en/docs/client/campus-sub-apps/). Paths below are relative to `features/pages/campus/sub_apps/`.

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

## Other modules
| Path | Feature |
|---|---|
| `ecard_paycode`, `campus_bus`, `weather` | Payment codes, arrival preview and weather |
| `pages/list`, `item_editor`, `item_detail` | Events and reminders |
| `pages/ai`, `lib/toolkit` | Conversations, live ASR and utility or network checkout handoff |
| `features/course_space`, `features/social` | Class collaboration, follows, blocks and direct messages |
| `features/account_center` | Credential adapters |
| `pages/settings` | Wallpaper and theme |
| `features/app_update`, `features/hot_update` | Website `GET /api/releases/latest` and `/hot-update/manifest.json` |
| `core/cloud_control`, `core/config/sub_app_config.dart` | Feature flags |

## In progress
`features/forum/` includes lists, posts, notifications, personal posts and moderation. Its tab is hidden by default. Auditing has no separate entry. Course sharing and university schedules continue to evolve. Ship new services with a route, entry, UI, data and error handling.
