---
title: "Plateformes"
description: "Cibles natives, HarmonyOS et grands écrans"
sidebar:
  order: 7
  label: "Plateformes"
---

## Mise en page
Partez d’une interface mobile fluide. Sur grand écran, envisagez une barre latérale ou NavigationRail. Sur ordinateur, signalez le survol et le focus avec InkWell.

> [!NOTE]
> Les cibles sont Android, iOS, Windows, macOS, Linux et HarmonyOS NEXT. Flutter Web, `web/` et `kIsWeb` ont été retirés.

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // Bureau
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

## Capacités
Marquez les fonctions indisponibles comme les paiements par `ohosSafe: false` sur `CampusGridApp` dans `campus_page.dart`. Le champ est défini dans `campus_grid_app.dart` et le filtrage dans `campus_apps_grid.dart`.

- Seul `layout.showBusPreviewCard` commande l’aperçu du bus, juxtaposable à la météo sur grand écran. Les widgets dépendent de la plateforme.
- Le site propose les paquets par plateforme. fjs natif utilise FFI et l’adaptateur ohos de `lib/core/scripting/fjs_runtime.dart`.
- Vérifiez les indicateurs `*Safe` pour `ohos/`. L’extension aTrust se trouve dans `ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets`. ArkTS est obscurci. `tool/ohos/build.ps1` retente une fois la compilation HAP. Voir `tool/ohos/BUILD.md`.
