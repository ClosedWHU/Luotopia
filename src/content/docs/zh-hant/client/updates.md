---
title: 安裝包更新與熱更新
description: app_update / hot_update 與官網 homepage 邊界
sidebar:
  order: 15
  label: 更新與熱更新
---

兩套機制，**不要混用**：

| | 安裝包更新 | 熱更新 |
|--|------------|--------|
| 程式碼 | `features/app_update` | `features/hot_update` |
| 產物 | APK / 桌麵包等 | JS 解析指令碼 |
| 源 | 官網 `GET /api/releases/latest` | 官網 `/hot-update/manifest.json` |
| 鑒權 | 無 | Ed25519 + checksum + 沙箱測試 |

均 **不經過** 業務伺服器 `:6262` 的 `system` 域（見 伺服器端 system）。

## 安裝包檢查

- UI：設定 → 關於 → 檢查更新；啟動任務也可軟提示。
- `receivePrereleaseUpdates`（開發者設定，**預設開**）控制是否帶 `?prerelease=1`。
- 預發佈開關與舊 channel 判斷的遷移說明見 [已移除與遷移](/zh-hant/docs/client/removed-and-migrated/#更新檢查的舊判斷)。
- 無正式版且關閉 prerelease 時，介面返回 not_found → 使用者看到檢查失敗。

## 熱更新

- `DefaultScripts`：編譯進包的兜底指令碼。
- 遠端指令碼：下載 → **簽名校驗** → 沙箱 → 落盤快取。
- 無 default、無快取時 `getScript` 返回空串，**不拋**；設定頁顯示「本機缺失 · 雲端 vN」。
- 新增 `ParserNames` 時：盡量補 default；至少保證 UI/載入路徑不因 throw 卡死。

公開文件只描述**流程與失敗語義**；不記錄私鑰、不貼上完整解析指令碼正文（見 公開文件邊界）。

## 相關

- [功能模組](/zh-hant/docs/client/features/)
- [使用者 · 設定](/zh-hant/docs/user/settings)
