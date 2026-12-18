---
title: UI 與元件
description: Material 3、主題與元件約定
sidebar:
  order: 6
  label: UI 與元件
---

## 約定

- 使用 **`package:flutter/material.dart`**
- 主題：`core/theme/theme_factory.dart`（`ThemeFactory.build` → `ThemeData(useMaterial3: true)` + `ColorScheme.fromSeed`），配合 `dynamic_color` 與 M3E 元件

## 原則

1. 語義色：`Theme.of(context).colorScheme`，少硬編碼顏色
2. 可復用：穩定 UI 抽到 `shared` 或 feature widgets
3. 圖示：優先 `AppIcons`（若專案有統一入口），避免頁面散落隨意 `Icons.*`

## 示例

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
        subtitle: Text('副標題', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

## WebView

校園 H5 用統一 **`AppWebViewPage`**，見 [WebView 規範](/zh-hant/docs/client/webview/)。

## 回饋：SnackBar 與彈窗層級

彈窗 / BottomSheet 統一掛在 **root Navigator**（`showAppDialog` / `showAppModalBottomSheet`）。
SnackBar 若只用頁面 `ScaffoldMessenger.of(context)`，會出現在對話框 **下面**。

統一入口（root messenger，疊在 root 導覽之上）：

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, '已複製');
// 或 showAppSnackBar(context, content: Text('…'));
```

- `MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)` 已在 `lib/app/app.dart` 接入。
- 資料行長按複製（`showAppInfoRowCopyMenu`）已走 root messenger。
- 新程式碼優先 `showAppSnackBar*`，避免在 dialog context 里直接 `ScaffoldMessenger.of`。

`AppLoadingIndicator`（M3E expressive）：適合整頁/按鈕內；**不要**塞進矮 SnackBar（會撐高）。短時操作用文案 SnackBar + 控件內小 spinner。

## 相關

- [多端適配](/zh-hant/docs/client/multi-platform/)
- [架構](/zh-hant/docs/client/architecture/)
