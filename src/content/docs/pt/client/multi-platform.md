---
title: "Adaptação por plataforma"
description: "HarmonyOS, telas largas e recursos"
sidebar:
  order: 7
  label: "Plataformas"
---

Priorize o celular com dimensões flexíveis. Em telas largas use NavigationRail ou barra lateral. No computador indique foco e passagem do ponteiro, por exemplo com `InkWell`.

> [!NOTE]
> O suporte ao Flutter Web foi removido, incluindo `web/`, `kIsWeb` e o destino de compilação web.

## Detecção

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // Computador
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

Para recursos específicos, use indicadores de dados. Em `campus_grid_app.dart`, `CampusGridApp` define `ohosSafe`. Em `campus_page.dart` marque os pagamentos de água, luz e internet com `ohosSafe: false`. `campus_apps_grid.dart` filtra as opções incompatíveis.

| Recurso | Diferenças |
|---|---|
| Ônibus | `layout.showBusPreviewCard` controla o cartão. Pode dividir a linha com o clima |
| fjs | Código nativo e FFI. Para ohos use `lib/core/scripting/fjs_runtime.dart` |
| Pacotes | Arquivos por plataforma no site oficial |
| Widgets | Só em algumas plataformas |
| `ohos/` | Projeto independente com indicadores `*Safe`, ArkTS ofuscado e extensão aTrust VPN em `ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets`. `tool/ohos/build.ps1` tenta novamente uma vez se o HAP falhar. Veja `tool/ohos/BUILD.md`. |

[UI](/pt/docs/client/components/) · [Atualizações](/pt/docs/client/updates/) · [Campus](/pt/docs/client/campus/)
