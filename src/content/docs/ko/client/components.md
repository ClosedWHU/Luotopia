---
title: "UI 및 컴포넌트"
description: "Material 3, 테마 및 컴포넌트 규칙"
sidebar:
  order: 6
  label: "UI 및 컴포넌트"
---

## 규칙

`package:flutter/material.dart`를 사용합니다. `core/theme/theme_factory.dart`에서 테마를 만들고 `dynamic_color`와 M3E를 결합합니다.

`ThemeFactory.build` → `ThemeData(useMaterial3: true)` + `ColorScheme.fromSeed`

## 원칙

1. 고정 색상 대신 `Theme.of(context).colorScheme`에서 의미에 맞게 선택합니다.
2. 안정된 UI는 `shared` 또는 기능별 widgets로 분리합니다.
3. 공통 `AppIcons`가 있으면 각 화면에 `Icons.*`를 흩어 놓지 말고 우선 사용합니다.

## 예시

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
        subtitle: Text('부제목', style: TextStyle(color: scheme.onSurfaceVariant)),
      ),
    );
  }
}
```

## WebView

교내 H5는 [`AppWebViewPage`](/ko/docs/client/webview/)로 통일합니다.

## SnackBar와 대화상자

대화상자와 BottomSheet는 root Navigator(`showAppDialog` / `showAppModalBottomSheet`)에 둡니다. 화면의 `ScaffoldMessenger.of(context)`로는 SnackBar가 대화상자 아래에 가리므로 위에 표시되는 root messenger를 사용합니다.

```dart
import 'package:luotopia/shared/presentation/widgets/app_snackbar.dart';

showAppSnackBarText(context, '복사했습니다');
// 또는 showAppSnackBar(context, content: Text('…'));
```

`lib/app/app.dart`에 `MaterialApp.router(scaffoldMessengerKey: rootScaffoldMessengerKey)`가 설정되어 있습니다. 길게 눌러 복사하는 `showAppInfoRowCopyMenu`도 사용합니다. 새 코드에서는 대화상자에서 직접 `ScaffoldMessenger.of`를 쓰지 말고 `showAppSnackBar*`를 호출하세요.

`AppLoadingIndicator`(M3E expressive)는 전체 화면이나 버튼용입니다. 낮은 SnackBar 높이를 늘리므로 짧은 작업은 텍스트 알림과 컨트롤 내 작은 스피너를 사용하세요.

## 관련 항목

[플랫폼 대응](/ko/docs/client/multi-platform/) · [설계](/ko/docs/client/architecture/)
