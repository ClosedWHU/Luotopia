---
title: "Platform support"
description: "Native targets, HarmonyOS and wide layouts"
sidebar:
  order: 7
  label: "Platform support"
---

## Layout
Start with a fluid mobile layout. On wide screens consider a sidebar or NavigationRail. Provide hover and focus feedback with InkWell on desktop.

> [!NOTE]
> Targets include Android, iOS, Windows, macOS, Linux and HarmonyOS NEXT. Flutter Web, `web/` and `kIsWeb` have been removed.

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // Desktop
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

## Capabilities
Mark unavailable items such as payments with `ohosSafe: false` on `CampusGridApp` in `campus_page.dart`. The field lives in `campus_grid_app.dart` and filtering in `campus_apps_grid.dart`.

- `layout.showBusPreviewCard` alone controls the bus preview. Wide screens can pair it with weather. Widgets depend on the platform.
- The website provides platform-specific release assets. Native fjs uses FFI with the ohos adapter in `lib/core/scripting/fjs_runtime.dart`.
- Check `*Safe` flags for `ohos/`. The aTrust extension is `ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets`. ArkTS uses obfuscation. `tool/ohos/build.ps1` retries a failed HAP once. See `tool/ohos/BUILD.md`.
