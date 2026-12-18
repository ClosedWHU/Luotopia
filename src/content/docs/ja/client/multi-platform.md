---
title: "マルチプラットフォーム対応"
description: "OS 別処理、HarmonyOS、広い画面でのレイアウト"
sidebar:
  order: 7
  label: "マルチプラットフォーム"
---

## 原則

モバイル優先の可変レイアウトを使い、広い画面では NavigationRail やサイドバーに切り替えます。デスクトップは Material の `InkWell` などでホバーやフォーカスに反応させます。

> [!NOTE]
> Flutter Web の `web/`、ビルド対象、`lib` の `kIsWeb` は削除済みです。対応は Android / iOS / Windows / macOS / Linux / HarmonyOS NEXT（ohos）です。

## OS 別処理

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // デスクトップ
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

機能差は条件分岐よりデータで表します。`campus_grid_app.dart` の `CampusGridApp` に `ohosSafe` があり、光熱費やネット料金の支払いなど非対応機能は `campus_page.dart` で `ohosSafe: false` とし、`campus_apps_grid.dart` で除外します。

## 機能別の差

| 機能 | 注意点 |
|---|---|
| バス到着カード | `layout.showBusPreviewCard` のみで制御。広い画面では天気と 2 列表示可能 |
| fjs | ネイティブ / FFI に依存。ohos は `lib/core/scripting/fjs_runtime.dart` で対応 |
| アプリ更新 | 公式サイトのリリース資産を OS 別に選択 |
| ウィジェット | 一部 OS のみ |
| `ohos/` | 独立プロジェクト。`*Safe` を参照。aTrust VPN 拡張 `ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets` を含み ArkTS は難読化済み。`tool/ohos/build.ps1` は HAP 失敗時に 1 回再試行。詳細は `tool/ohos/BUILD.md` |

## 関連項目

[UI](/ja/docs/client/components/) · [更新](/ja/docs/client/updates/) · [キャンパス](/ja/docs/client/campus/)
