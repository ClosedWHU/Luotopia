---
title: "Interface et composants"
description: "Material 3, thèmes et messages"
sidebar:
  order: 6
  label: "Interface et composants"
---

## Thème
Importez `package:flutter/material.dart`. Dans `core/theme/theme_factory.dart`, `ThemeFactory.build` associe `ThemeData(useMaterial3: true)`, `ColorScheme.fromSeed`, `dynamic_color` et M3E. Lisez les couleurs sémantiques via `Theme.of(context).colorScheme`, privilégiez `AppIcons` et rangez les widgets réutilisables dans shared ou la fonctionnalité.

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
        subtitle: Text('Sous-titre', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

## WebView
Utilisez [AppWebViewPage](/fr/docs/client/webview/) pour les pages web du campus.

## SnackBar
Les fenêtres et panneaux utilisent le Navigator racine via `showAppDialog` et `showAppModalBottomSheet`. Un `ScaffoldMessenger.of(context)` local peut rester masqué. Utilisez le gestionnaire racine.

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, 'Copié');
// showAppSnackBar(context, content: Text('…'));
```

`lib/app/app.dart` configure `MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)`. La copie utilise `showAppInfoRowCopyMenu`. Employez `showAppSnackBar*` pour les messages. Réservez `AppLoadingIndicator` aux pages ou boutons. Gardez les SnackBars courts et placez un petit indicateur dans la commande.
