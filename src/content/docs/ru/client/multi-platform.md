---
title: "Поддержка платформ"
description: "Ветвление, HarmonyOS и широкие экраны"
sidebar:
  order: 7
  label: "Поддержка платформ"
---

## Принципы

Начните с гибкого мобильного макета. На широком экране можно использовать NavigationRail или боковое меню. На компьютере показывайте наведение и фокус, например через `InkWell`.

> [!NOTE]
> Flutter Web удалён, включая `web/`, цель сборки и `kIsWeb` в `lib`. Поддерживаются Android, iOS, Windows, macOS, Linux, HarmonyOS NEXT (ohos).

## Выбор платформы

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // Компьютеры
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

Для различий возможностей используйте данные. Поле `ohosSafe` модели `CampusGridApp` (`campus_grid_app.dart`) задаётся в `campus_page.dart`. `campus_apps_grid.dart` отфильтровывает на ohos недоступные операции вроде оплаты воды, электричества и интернета с `ohosSafe: false`.

| Возможность | Особенности |
|---|---|
| Автобус | Только `layout.showBusPreviewCard`. На широких экранах рядом с погодой |
| fjs | Нативный код и FFI, адаптация ohos — `lib/core/scripting/fjs_runtime.dart` |
| Обновления | Ресурсы выпуска на сайте различаются по платформе |
| Виджеты | На отдельных платформах |
| `ohos/` | Отдельный проект, флаги `*Safe`, aTrust VPN (`ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets`), обфускация ArkTS. Сборка `tool/ohos/build.ps1` (один повтор при сбое HAP), `tool/ohos/BUILD.md` |

[UI](/ru/docs/client/components/) · [Обновления](/ru/docs/client/updates/) · [Кампус](/ru/docs/client/campus/)
