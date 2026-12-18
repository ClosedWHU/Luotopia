---
title: "Настройка среды"
description: "Установка Flutter, запуск и подключение к серверу"
sidebar:
  order: 1
  label: "Настройка среды"
---

## Требования

Flutter 3.x / Dart 3.x, VS Code или Android Studio, эмулятор или физическое устройство.

## Запуск

> [!IMPORTANT]
> `lib/core/l10n/arb` — подмодуль `ClosedWHU/Luotopia-i18n`. Используйте `git clone --recurse-submodules` или после клонирования `git submodule update --init`, иначе генератору локализации не хватит файлов ARB.

```bash
cd app
flutter pub get
flutter run
```

### Android Release

В Windows команда `build-release.bat` по умолчанию собирает arm64 для большинства устройств, `build-release.bat all` — все ABI. Включены `--obfuscate` и разделение отладочных данных. Кеш Cargo/fjs в `.cargo-target` (см. `.gitignore`) переживает `flutter clean`.

iOS — `app/build-ios*.sh`, Windows MSIX — `msix_config` в `pubspec`.

### HarmonyOS NEXT

OH Flutter 3.35 (неофициальный SDK, ограничения в `pubspec.yaml`). `tool/ohos/build.ps1` / `tool/ohos/env.ps1`, см. `tool/ohos/BUILD.md`.

## Подключение к серверу

1. Запустите сервер, например на порту **6262**.
2. В debug/profile режим разработчика включён по умолчанию, в стабильной версии требуется `developer.channel`.
3. Задайте единый URL в настройках разработчика. Иначе порты Auth и OpenAPI могут различаться. Эмулятор — `http://10.0.2.2:6262`, устройство — `http://<LAN-IP>:6262`.
4. По желанию проверьте в локальной сети `:6262/health`.

Обновления, скрипты и ссылки по-прежнему загружаются с `https://www.whu.sb`.

## OpenAPI

В `app/` запустите генерацию клиента `lib/core/api_client` (`dart-dio` + built_value).

```powershell
pwsh tool/generate_openapi_client.ps1
```

1. `go run scripts/export_openapi.go` → `server/openapi.json`.
2. openapi-generator → `lib/core/api_client` (7.23.0, `app/openapitools.json`).
3. `dart pub get`, `build_runner build`, `dart fix`, `dart format`.

Не правьте результат вручную. Под контролем версий только `lib/`. Исключены `.openapi-generator/`, `build/`, `.dart_tool/`, `doc/`, `test/`. Перед использованием запустите `dart analyze`. Подробности — OpenAPI contract, `server/scripts/README.md`.

## Диагностика

| Проблема | Действие |
|---|---|
| Зависимости iOS | `cd ios && pod install` |
| Нет связи | Порт, фаервол, общая сеть |
| Цикл 401 | refresh, время и ключи сервера |
| Ошибка обновления Release | prerelease, [API сайта](/ru/docs/client/updates/) |

[Вход](/ru/docs/client/auth/) · [API](/ru/docs/client/api-integration/) · [Руководство](/ru/docs/user/)
