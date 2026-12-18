---
title: "Giao diện và thành phần"
description: "Material 3, chủ đề và quy ước thành phần"
sidebar:
  order: 6
  label: "Giao diện và thành phần"
---

## Quy ước

Dùng `package:flutter/material.dart`. Chủ đề nằm ở `core/theme/theme_factory.dart` (`ThemeFactory.build` → `ThemeData(useMaterial3: true)` + `ColorScheme.fromSeed`), kết hợp `dynamic_color` và thành phần M3E.

1. Lấy màu ngữ nghĩa từ `Theme.of(context).colorScheme`.
2. Tách thành phần ổn định vào `shared` hoặc widgets của tính năng.
3. Ưu tiên bộ chung `AppIcons` thay cho `Icons.*`.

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
        subtitle: Text('Phụ đề', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

Trang web của trường dùng [`AppWebViewPage`](/vi/docs/client/webview/).

## SnackBar và hộp thoại

`showAppDialog` và `showAppModalBottomSheet` dùng Navigator gốc. Thông báo từ `ScaffoldMessenger.of(context)` của trang nằm dưới hộp thoại. Hãy dùng messenger gốc phía trên lớp điều hướng.

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, 'Đã sao chép');
// hoặc showAppSnackBar(context, content: Text('…'));
```

`MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)` đã được nối trong `lib/app/app.dart`. `showAppInfoRowCopyMenu` dùng nó khi nhấn giữ để sao chép. Trong hộp thoại ưu tiên `showAppSnackBar*`.

`AppLoadingIndicator` (M3E expressive) phù hợp cho cả trang hoặc nút nhưng làm SnackBar cao lên. Với thao tác ngắn, dùng SnackBar văn bản và vòng xoay nhỏ trong điều khiển.

[Nền tảng](/vi/docs/client/multi-platform/) · [Kiến trúc](/vi/docs/client/architecture/)
