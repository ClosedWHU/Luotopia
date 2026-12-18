---
title: "UI and components"
description: "Material 3, themes and feedback"
sidebar:
  order: 6
  label: "UI and components"
---

## Theme
Import `package:flutter/material.dart`. In `core/theme/theme_factory.dart`, `ThemeFactory.build` combines `ThemeData(useMaterial3: true)`, `ColorScheme.fromSeed`, `dynamic_color` and M3E. Read semantic colors from `Theme.of(context).colorScheme`, prefer `AppIcons` and extract reusable widgets into shared or feature directories.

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
        subtitle: Text('Subtitle', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

## WebView
Use [AppWebViewPage](/en/docs/client/webview/) for campus web pages.

## SnackBar
Dialogs and sheets use the root Navigator via `showAppDialog` and `showAppModalBottomSheet`. A page-level `ScaffoldMessenger.of(context)` can render below dialogs. Use the root messenger instead.

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, 'Copied');
// showAppSnackBar(context, content: Text('…'));
```

`lib/app/app.dart` wires `MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)`. Copy menus use `showAppInfoRowCopyMenu`. Use `showAppSnackBar*` for new messages. Reserve `AppLoadingIndicator` for pages or buttons. Keep brief SnackBars text-only and place a small spinner in the control.
