---
title: "Структура каталогов"
description: "Корень app, слои app/lib и зависимости"
sidebar:
  order: 3
  label: "Структура каталогов"
---

См. правила в `app/lib/README.md`.

## `app/lib/`

```text
app/lib/
├── main.dart
├── app/              # запуск, маршруты, оболочка, сборка
├── core/             # инфраструктура
├── features/         # экраны, аккаунты, погода
├── shared/           # общие модели и UI
└── toolkit/          # AI Agent runtime
```

`toolkit/data/` содержит адаптеры (`payment_checkout_vault.dart`, `water_electric_adapters.dart`, `school_net_adapters.dart`). `toolkit/application/` — определения инструментов и каталог, `toolkit/credentials/` — поставщики учётных данных, `toolkit/upstream/` — интеграции хоста (`apple_shortcuts/`).

## `app/`

| Каталог | Назначение | Ограничения |
|---|---|---|
| `lib/` | Код приложения | — |
| `test/`, `integration_test/` | Модульные, Widget и интеграционные тесты | `test/` не копирует структуру `lib/`, см. `app/DEVELOPMENT.md` |
| `tool/` | Локальные скрипты сборки, генерации, подготовки, исправлений и проверок | `tool/ohos/` HarmonyOS, `tool/luotopia_lints/` lint, `tool/reference/` бинарные образцы, `tool/oneoff/` разовые скрипты вне Git кроме README |
| `scripts/` | CI, объединение и фильтрация покрытия, очистка runner, патчи и подготовка Windows | Перед перемещением обновите `app/.github/workflows/pr-ci.yml` и `app-release.yml` (homepage) |
| `packaging/` | Шаблоны манифестов и упаковка `winget/`, `scoop/`, `aur/`, `linux/` (deb, AppImage, Flatpak, .desktop) | Декларативные шаблоны магазинов хранятся отдельно от `tool/`. Ссылки — `app-release.yml`, `test/app/aur_packaging_test.dart`, `packaging/aur/render.sh`, `packaging/README.md` |
| `fastlane/` | Apple Match, `apple_build`, `apple_upload`, `apple_distribute`, `apple_status` | Стандартный путь для `bundle exec fastlane <lane>`. `ROOT` в `fastlane/lib/apple_release.rb` на два уровня выше `__dir__`. `fastlane/README.md` |
| `native/` | Rust `key_obfuscator` | Сборка для каждой платформы через `tool/build_key_obfuscator.*` |
| `packages/` | `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_core`, `luotopia_toolkit_virtual_cli` | Локальные path-зависимости `pubspec.yaml` |
| `assets/` | Ресурсы и автономные настройки `assets/config/feature_defaults.json` | Проверка флагов мини-приложений — `tool/check_sub_app_gates.*` + pre-commit |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | Проекты платформ | `ohos/README.md` |
| `.github/` | `flutter-ci`, `pr-ci`, `prebuilt-natives-trigger`, `semgrep-reaper` | Выпуски Apple и настольных версий в репозитории homepage |
| `.githooks/` | `pre-commit` проверяет флаги и запускает `dart fix` + `dart format` для индексированных Dart-файлов | `tool/bootstrap_workspace.*` → `core.hooksPath`. CI повторяет проверки |
| `docs/` | relay, поддержка виджетов | Отдельно от сайта `../docs` |

`lib/core/l10n/arb` — подмодуль [Luotopia-i18n](https://github.com/ClosedWHU/Luotopia-i18n) (Weblate). Фиксируйте изменения отдельно, затем обновите `lib/core/l10n/generated/` через `tool/flutter_l10n.sh` (`flutter gen-l10n`).

В корне — `pubspec.yaml` (зависимости, `msix_config`), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, `Gemfile` + `.ruby-version` (fastlane / CocoaPods), `.gitmodules`, `.gitattributes` (`* text=auto eol=lf`).

## core/

Здесь хранятся темы, l10n, хранилище, сеть, конфигурация, адаптация платформ и семантические значки (`AppIcons`). Правила расписания, событий и частный UI оставьте модулям.

## features/

| Каталог | Назначение |
|---|---|
| `features/pages/` | home, list, campus, settings, ai, weather |
| `features/luotopia_auth/` | Аккаунт Luotopia |
| `features/whu_auth/` | Аутентификация WHU |
| `features/weather/` | Погода напрямую от поставщика |
| `features/campus_bus/` | Данные и карточка автобуса |
| `features/app_update/` | Проверка версии (Pages Function) |
| `features/hot_update/` | Обновление скриптов (manifest + Ed25519) |
| `features/forum/`, `course_review/`, `course_space/`, `social/`, `dining/` | Самостоятельные модули |
| `features/account_center/` | Адаптеры аккаунтов и доступа |
| `features/ecard_paycode/` | Код оплаты E-карты |

Создавайте `presentation`, `domain`, `data` только по необходимости. Для каждого пункта кампуса — свой `features/pages/campus/sub_apps/<name>/`.

## shared/

Общие сущности, интерфейсы репозиториев, объекты значений и компоненты. Не помещайте сюда запуск и полноэкранный Scaffold.

## Зависимости

```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

`domain` не зависит от `presentation` / `data`. Для слабой связанности модулей используйте `shared/`.

## Маршруты

Константы — `app/lib/app/router/app_route_paths.dart`. Отдельная регистрация в `campus_*_routes`, `settings_*_routes`.

[Архитектура](/ru/docs/client/architecture/) · [Модули](/ru/docs/client/features/)
