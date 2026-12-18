---
title: "Interfaz y componentes"
description: "Material 3, temas y convenciones"
sidebar:
  order: 6
  label: "Interfaz y componentes"
---

## Tema

Usa `package:flutter/material.dart`. En `core/theme/theme_factory.dart`, `ThemeFactory.build` combina `ThemeData(useMaterial3: true)`, `ColorScheme.fromSeed`, `dynamic_color` y componentes M3E.

Prefiere colores semánticos de `Theme.of(context).colorScheme`. Extrae la UI reutilizable a `shared` o al módulo. Si existe `AppIcons`, úsalo para centralizar `Icons.*`.

```dart
import 'package:flutter/material.dart';

class ExampleCard extends StatelessWidget {
  const ExampleCard({super.key, required this.title});
  final String title;

  @override
  Widget build(BuildContext context) {
    final scheme = Theme.of(context).colorScheme;
    return Card(
      child: ListTile(
        title: Text(title),
        subtitle: Text('Subtítulo', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

Para páginas del campus usa [`AppWebViewPage`](/es/docs/client/webview/).

## SnackBar y diálogos

`showAppDialog` y `showAppModalBottomSheet` usan el Navigator raíz. El `ScaffoldMessenger.of(context)` de la pantalla queda por debajo. Usa el mensajero raíz:

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, 'Copiado');
// o showAppSnackBar(context, content: Text('…'));
```

`lib/app/app.dart` ya configura `MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)`. `showAppInfoRowCopyMenu` también usa el mensajero raíz al copiar con una pulsación larga. Prefiere `showAppSnackBar*` en diálogos.

Reserva `AppLoadingIndicator` (M3E) para páginas o botones. En una SnackBar pequeña aumenta la altura. Para acciones breves usa texto y un indicador pequeño en el control.

[Plataformas](/es/docs/client/multi-platform/) · [Arquitectura](/es/docs/client/architecture/)
