---
title: "Adaptación por plataforma"
description: "HarmonyOS, pantallas anchas y capacidades"
sidebar:
  order: 7
  label: "Plataformas"
---

Diseña primero para móviles con dimensiones flexibles. En pantallas anchas usa NavigationRail o barra lateral. En escritorio indica el foco y el paso del puntero, por ejemplo con `InkWell`.

> [!NOTE]
> Se eliminó Flutter Web, incluidos `web/`, `kIsWeb` y el destino de compilación web.

## Detección

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // Escritorio
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

Para funciones concretas, usa indicadores de datos. En `campus_grid_app.dart`, `CampusGridApp` define `ohosSafe`. En `campus_page.dart` marca los pagos de suministros e internet con `ohosSafe: false`. `campus_apps_grid.dart` filtra las opciones incompatibles.

| Función | Diferencias |
|---|---|
| Autobús | `layout.showBusPreviewCard` controla la tarjeta. Puede compartir fila con el tiempo |
| fjs | Código nativo y FFI. Para ohos usa `lib/core/scripting/fjs_runtime.dart` |
| Paquetes | Archivos por plataforma en el sitio oficial |
| Widgets | Solo algunas plataformas |
| `ohos/` | Proyecto independiente con indicadores `*Safe`, ArkTS ofuscado y extensión aTrust VPN en `ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets`. `tool/ohos/build.ps1` reintenta una vez si falla el HAP. Consulta `tool/ohos/BUILD.md`. |

[UI](/es/docs/client/components/) · [Actualizaciones](/es/docs/client/updates/) · [Campus](/es/docs/client/campus/)
