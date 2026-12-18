---
title: 已移除與遷移項
description: 用戶端不應再使用的協議、目錄與舊行為
sidebar:
  order: 17
  label: 已移除與遷移
---

以下廢棄約定僅針對用戶端。新程式碼使用「替代方案」，不要按舊文件或舊分支實現。

## 全站請求 HMAC

| 舊做法 | 目前替代 |
|--------|----------|
| `X-Api-Sign` / `X-Api-Ts`，或硬編碼全局 `api_secret` | HTTPS + `Authorization: Bearer <token>`；必要時使用使用者級 API 憑證 |

業務請求**不再**實現全站 body HMAC。使用者級 `X-Api-Key` / `X-Api-Secret` 是單獨的窄權限集成憑證，不等同全站簽名。

## 舊校園目錄

課程匯入與部分校園頁已遷至 `features/pages/campus/sub_apps/`。完整舊/新路徑映射見 [子應用目錄](/zh-hant/docs/client/campus-sub-apps/#舊路徑遷移表)。

新增程式碼不得創建獨立 `sub_apps/course_import/`，應放入 `sub_apps/timetable/course_import/`。

## 更新檢查的舊判斷

Release / stable 建置不再因 channel 自動排除 prerelease。是否請求預發佈由 `receivePrereleaseUpdates` 決定（預設開），見 [更新與熱更新](/zh-hant/docs/client/updates/)。

## 不要依賴

- 未文件化的業務 API、偵錯開關或內部 WebView bridge 名稱。
- 將武大 Cookie 放進 Luotopia 業務 API 請求。
- 舊頁面路徑的 import；遷移期如有 export 轉發，以目前目錄為準。

## 相關

- [認證與帳戶](/zh-hant/docs/client/auth/)
- [API 對接](/zh-hant/docs/client/api-integration/)
- 公開文件邊界
