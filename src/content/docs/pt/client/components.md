---
title: "Interface e componentes"
description: "Material 3, temas e convenções"
sidebar:
  order: 6
  label: "Interface e componentes"
---

## Tema

Use `package:flutter/material.dart`. Em `core/theme/theme_factory.dart`, `ThemeFactory.build` combina `ThemeData(useMaterial3: true)`, `ColorScheme.fromSeed`, `dynamic_color` e componentes M3E.

Prefira cores semânticas de `Theme.of(context).colorScheme`. Extraia a UI reutilizável para `shared` ou para o módulo. Se houver `AppIcons`, use-o para centralizar `Icons.*`.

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

Para páginas do campus use [`AppWebViewPage`](/pt/docs/client/webview/).

## SnackBar e diálogos

`showAppDialog` e `showAppModalBottomSheet` usam o Navigator raiz. O `ScaffoldMessenger.of(context)` da tela fica por baixo. Use o mensageiro raiz:

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, 'Copiado');
// ou showAppSnackBar(context, content: Text('…'));
```

`lib/app/app.dart` já configura `MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)`. `showAppInfoRowCopyMenu` também usa o mensageiro raiz ao copiar com um toque longo. Prefira `showAppSnackBar*` em diálogos.

Reserve `AppLoadingIndicator` (M3E) para páginas ou botões. Em uma SnackBar pequena, ele aumenta a altura. Para ações curtas, use texto e um indicador pequeno no controle.

[Plataformas](/pt/docs/client/multi-platform/) · [Arquitetura](/pt/docs/client/architecture/)
