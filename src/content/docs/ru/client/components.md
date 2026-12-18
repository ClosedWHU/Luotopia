---
title: "Интерфейс и компоненты"
description: "Material 3, темы и компоненты"
sidebar:
  order: 6
  label: "Интерфейс и компоненты"
---

## Правила

Используйте `package:flutter/material.dart`. Тема задаётся в `core/theme/theme_factory.dart` (`ThemeFactory.build` → `ThemeData(useMaterial3: true)` + `ColorScheme.fromSeed`), совместно с `dynamic_color` и компонентами M3E.

1. Берите семантические цвета из `Theme.of(context).colorScheme`.
2. Переносите стабильные элементы в `shared` или widgets модуля.
3. Предпочитайте общий набор `AppIcons` вместо разрозненных `Icons.*`.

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
        subtitle: Text('Подзаголовок', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

Для веб-страниц кампуса используйте [`AppWebViewPage`](/ru/docs/client/webview/).

## SnackBar и диалоги

`showAppDialog` и `showAppModalBottomSheet` используют корневой Navigator. Уведомления через `ScaffoldMessenger.of(context)` на экране окажутся под диалогом. Используйте корневой messenger над навигацией.

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, 'Скопировано');
// или showAppSnackBar(context, content: Text('…'));
```

`MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)` уже подключён в `lib/app/app.dart`. `showAppInfoRowCopyMenu` использует его при копировании долгим нажатием. В диалогах выбирайте `showAppSnackBar*`.

`AppLoadingIndicator` (M3E expressive) подходит для страницы или кнопки, но растягивает низкий SnackBar. Для коротких операций показывайте текст и небольшой индикатор внутри элемента управления.

[Платформы](/ru/docs/client/multi-platform/) · [Архитектура](/ru/docs/client/architecture/)
