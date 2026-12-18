---
title: 校園功能開發
description: 校園頁子應用、whu_auth、WebView 約定
sidebar:
  order: 10
  label: 校園功能
---

校園頁入口在 `features/pages/campus/`。子應用放在：

```text
lib/features/pages/campus/sub_apps/<子應用名>/
```

每個一級目錄對應一個真實子應用。輔助程式碼放在所屬子應用內。

詳細說明：

- [校園子應用目錄](/zh-hant/docs/client/campus-sub-apps/)
- [教務認證](/zh-hant/docs/client/campus-whu-auth/)
- [WebView](/zh-hant/docs/client/webview/)

## 開發順序（摘要）

1. 明確查詢型還是互動型（是否改遠端狀態）
2. 接 `whu_auth` 檢查登入 / 重新整理
3. data 層請求與模型轉換
4. 頁面狀態：載入 / 空 / 錯誤 / 未登入
5. 路由 + 校園入口一起合入

## 與伺服器端邊界

| 能力 | 用戶端 | 伺服器端 |
|------|--------|--------|
| 個人教務課表匯入 | 直連教務 | 不收 Cookie |
| 空閒教室 / 部分主資料 | UI + 可選 API | `campus/*` 域 |
| E 卡 / 座位 / 場館 | 多為本機工作階段 + WebView | 不代持密碼 |
| 課程評價資格 | 本機成績 → 同步最小資料 | identity / course_review |
| 校園巴士預覽 | `CampusBusCard` + 版面設定偏好 | 不經過業務伺服器 |
| 安裝包更新 / 熱更新指令碼 | 官網 `www.whu.sb` | 非 `system` 域（見下） |

詳見 伺服器端 · 校園邊界。

## 校巴卡片 vs 網格

`campus_page.dart`：

```text
showBusPreview = layout.showBusPreviewCard
```

- 為 true：渲染預覽卡片，`excludedAppIds` 含 `bus`（網格無圖示）
- 為 false：無卡片，網格顯示校巴（除非使用者 `hiddenAppIds`）

**不要**再用登入狀態門控卡片，否則未登入時開關「開」仍只看到網格圖示，編輯態開關會顯得無效。
編輯 UI：開關放在天氣/校巴卡片下方、App 網格編輯欄上方。

## 相關

- [認證](/zh-hant/docs/client/auth/)
- [功能模組](/zh-hant/docs/client/features/)
- [使用者指南](/zh-hant/docs/user/)
