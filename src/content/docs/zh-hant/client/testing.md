---
title: 測試
description: Flutter 測試約定與重點目錄
sidebar:
  order: 16
  label: 測試
---

## 命令

```bash
cd app
flutter test
# 單檔案示例
flutter test test/features/hot_update/
flutter test test/features/campus/
```

部分環境用 `dart test` 可能因 Flutter UI 依賴失敗，**優先 `flutter test`**。

## 建議

| 層級 | 內容 |
|------|------|
| 單元 | domain 規則、純 Dart 轉換、GPA、版本比較等 |
| Widget | 關鍵頁面狀態（載入 / 空 / 錯誤） |
| 集成 | 可選；網路用 mock。`integration_test/` 已有 smoke、AI stream、voice 套件 |

- 測 ViewModel / Notifier 時用 `ProviderContainer`，避免依賴真實網路
- `whu_auth`、Dio 用 mock 介面
- 生成程式碼（`api_client`）一般不單測實現細節
- 含 `AppLoadingIndicator` / 持續動畫的頁面：`pumpAndSettle` 可能永不結束，用 `pump` + 超時或 mock

## 儲存庫中已有重點測試（示例）

| 路徑 | 覆蓋 |
|------|------|
| `test/features/hot_update/` | manifest 簽名 / canonical JSON |
| `test/features/app_update/` | 版本比較 |
| `test/features/campus/` | 網格排除、版面設定設定 |
| `test/features/item_detail/` 等 | 事項 / 動畫相關 |

## 相關

- [狀態管理](/zh-hant/docs/client/state-management/)
- [架構](/zh-hant/docs/client/architecture/)
- [更新與熱更新](/zh-hant/docs/client/updates/)
