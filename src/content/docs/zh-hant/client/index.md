---
title: 用戶端開發
description: Flutter 用戶端文件入口
sidebar:
  order: 0
  label: 概覽
---

Flutter 跨平台 App（Riverpod + Material 3 + go_router）。程式碼在 monorepo 的 `app/`。

側欄按閱讀順序排列。快速跳轉：

| 目標 | 文件 |
|--------|-----|
| 裝環境、聯調後端 | [環境搭建](/zh-hant/docs/client/setup/) |
| 目錄與分層 | [架構](/zh-hant/docs/client/architecture/) · [目錄結構](/zh-hant/docs/client/project-structure/) · [Feature 約定](/zh-hant/docs/client/feature-architecture/) |
| 狀態 / UI | [狀態管理](/zh-hant/docs/client/state-management/) · [UI 與元件](/zh-hant/docs/client/components/) · [多端](/zh-hant/docs/client/multi-platform/) |
| 登入與業務 API | [認證](/zh-hant/docs/client/auth/) · [API 對接](/zh-hant/docs/client/api-integration/) |
| 校園子應用 | [校園功能](/zh-hant/docs/client/campus/) · [教務認證](/zh-hant/docs/client/campus-whu-auth/) · [子應用目錄](/zh-hant/docs/client/campus-sub-apps/) · [WebView](/zh-hant/docs/client/webview/) |
| 能力地圖 / 更新 | [功能模組](/zh-hant/docs/client/features/) · [更新與熱更新](/zh-hant/docs/client/updates/) · [雲控](/zh-hant/docs/client/cloud-control/) |
| 測試 / 遷移項 | [測試](/zh-hant/docs/client/testing/) · [已移除與遷移](/zh-hant/docs/client/removed-and-migrated/) |

其他分區：

- [使用者怎麼用 App](/zh-hant/docs/user/)
- 伺服器端開發

## 硬性約定

- UI：**Material 3**（含 M3E loading；SnackBar 用 `showAppSnackBar*`）
- 業務 API：`Authorization: Bearer`，無請求 HMAC 簽名
- 武大教務工作階段：只在裝置本機（`whu_auth`）
- 天氣：用戶端直連第三方
- 安裝包更新 / 解析指令碼熱更新：官網 `www.whu.sb`（homepage），**不是**業務伺服器 `system/update`
- Feature 分層與遷址狀態：[Feature 約定](/zh-hant/docs/client/feature-architecture/)

公開文件只寫到**契約與工程邊界**；第三方協議細節與金鑰見 公開文件邊界。
