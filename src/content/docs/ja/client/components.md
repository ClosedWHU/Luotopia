---
title: "UI とコンポーネント"
description: "Material 3、テーマ、コンポーネントの規約"
sidebar:
  order: 6
  label: "UI とコンポーネント"
---

## 規約

`package:flutter/material.dart` を使います。`core/theme/theme_factory.dart` でテーマを作り、`dynamic_color` と M3E を組み合わせます。

`ThemeFactory.build` → `ThemeData(useMaterial3: true)` + `ColorScheme.fromSeed`

## 原則

1. 色は固定値を避け `Theme.of(context).colorScheme` から意味に応じて選びます。
2. 安定した UI は `shared` または機能の widgets に切り出します。
3. 共通の `AppIcons` があれば各画面に `Icons.*` を散在させず優先します。

## 例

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
        subtitle: Text('サブタイトル', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

## WebView

学内 H5 は [`AppWebViewPage`](/ja/docs/client/webview/) に統一します。

## SnackBar とダイアログ

ダイアログと BottomSheet は root Navigator（`showAppDialog` / `showAppModalBottomSheet`）に置きます。画面の `ScaffoldMessenger.of(context)` では SnackBar がダイアログの下に隠れるため、上に重なる root messenger を使います。

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, 'コピーしました');
// または showAppSnackBar(context, content: Text('…'));
```

`lib/app/app.dart` で `MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)` を設定済みです。長押しコピーの `showAppInfoRowCopyMenu` も対応済みです。新規コードはダイアログ内で直接 `ScaffoldMessenger.of` を使わず `showAppSnackBar*` を呼びます。

`AppLoadingIndicator`（M3E expressive）は全画面やボタン用です。低い SnackBar が高くなるため、短い処理にはテキスト通知と操作部の小さなスピナーを使います。

## 関連項目

[マルチプラットフォーム](/ja/docs/client/multi-platform/) · [設計](/ja/docs/client/architecture/)
