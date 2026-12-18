---
title: 多端適配
description: 平台分支、鴻蒙適配與寬屏版面設定約定
sidebar:
  order: 7
  label: 多端適配
---

## 原則

- 行動版優先流式版面設定
- 寬屏可換導覽形態（如 NavigationRail / 側欄，以實現為準）
- Desktop：提供 hover / focus 回饋（Material `InkWell` 等）

> [!NOTE]
> 專案已移除全部 Flutter Web 支援（無 `web/` 目錄、無 Web 建置目標、`lib` 中無 `kIsWeb` 殘留）。目標平台為 Android / iOS / Windows / macOS / Linux / HarmonyOS NEXT（ohos）。

## 平台分支

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // 桌面
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

能力級差異不用執行階段分支硬編碼，優先用資料標記。如校園網格 `CampusGridApp` 的 `ohosSafe` 欄位（`campus_grid_app.dart`）：在 ohos 上不可用的能力（如水電網費繳納）標記 `ohosSafe: false`（`campus_page.dart`），由網格元件過濾（`campus_apps_grid.dart`）。

## 與能力相關的平台差異（摘要）

| 能力 | 備注 |
|------|------|
| 校園巴士預覽卡片 | 僅由版面設定偏好控制（`layout.showBusPreviewCard`）；桌面寬屏可雙列天氣+校巴 |
| 熱更新 / fjs | fjs 依賴原生 / FFI；ohos 走 `lib/core/scripting/fjs_runtime.dart` 平台適配 |
| 安裝包檢查 | 各平台下載資源由官網 release assets 區分 |
| 桌面小工具 | 僅部分平台 |
| 鴻蒙 `ohos/` | 獨立工程目錄，能力以程式碼 `*Safe` 標記為準；含 aTrust VPN 擴展（`ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets`）；ArkTS 已啟用混淆；建置入口 `tool/ohos/build.ps1`（HAP 建置失敗自動重試一次），詳見 `tool/ohos/BUILD.md` |

## 相關

- [UI 與元件](/zh-hant/docs/client/components/)
- [更新與熱更新](/zh-hant/docs/client/updates/)
- [校園功能](/zh-hant/docs/client/campus/)
