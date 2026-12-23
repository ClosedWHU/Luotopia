---
title: 認證與帳戶
description: 珞家 JWT、武大教務工作階段、開發者伺服器
sidebar:
  order: 8
  label: 認證與帳戶
---

用戶端存在兩套彼此獨立的身分體系，認證資訊與用途均不同，**不要交叉使用**。

## 對比

| | 武大 / 教務 | 珞家 Luotopia |
|--|-------------|---------------|
| 程式碼 | `features/whu_auth/` | `features/luotopia_auth/` |
| 用途 | 課表匯入、成績、座位、場館、E 卡… | 社區、評價等雲端 API |
| 儲存 | 本機工作階段 / Cookie | access + refresh token |
| 是否發往珞家 API | **否**（Cookie 不上雲） | 是（Bearer） |

使用者操作見 [使用者指南](/zh-hant/docs/user/)。

## 珞家 JWT

1. 登入 / 註冊：`LuotopiaAuthRepository` → 伺服器端 identity
2. Token：secure storage（見 `core/security` 等）
3. 請求：`api_providers.dart` 注入 `Authorization: Bearer …`
4. 401：攔截器呼叫 `refreshSession`，成功則重試，失敗則清工作階段

伺服器端預設 `/api/v1/*` 需登入；白名單見 伺服器端安全策略。

## Base URL

| 設定 | 典型 |
|------|------|
| `AppConfig.apiBaseUrl` | 預設 `https://luotopia-api-prod.tsinbei.cn`（可由 `LUOTOPIA_API_URL` 編譯期覆蓋） |
| 開發者 `customServerUrl` | 覆蓋預設，如模擬器 `http://10.0.2.2:6262`、真機 `http://<區域網路 IP>:6262` |
| `AppConfig.siteBaseUrl` | 官網 `https://www.whu.sb`（更新 / 熱更新 / 法律 / 友情連結） |

開啟：debug/profile 建置下開發者模式預設開啟；穩定版由雲控 `developer.channel` 授予。入口為 **設定 → 開發者**。

`customServerUrl` **只**覆蓋珞家業務伺服器，**不**改變 `siteBaseUrl`。

## 珞家帳戶安全（`luotopia_auth`）

`features/luotopia_auth/` 同時負責以下帳戶安全能力（註冊登入與工作階段見上文）：

- Passkey（密碼免密登入 / 第二因素 / 步進驗證）、TOTP、MFA 恢復碼、多工作階段管理（下線其他裝置）
- API 憑證（Key + Secret）簽發與管理
- 社交帳戶（Ham OAuth2）綁定 / 解綁

詳見 伺服器端 · 身分認證。

## 武大教務（`whu_auth`）

- 登入頁 / 設定中的武大帳戶
- 能力：原生 CAS 登入、CAS TOTP、可信裝置、教務（datarepo）與自費轉診（zyfzzd）服務
- 生命週期：背景過久可主動重新整理教務工作階段
- WebView 校園業務：統一用 `AppWebViewPage` 模式掛 Cookie / Header

詳見 [校園頁教務認證](/zh-hant/docs/client/campus-whu-auth/)。

## 遷移提示

全站請求 HMAC 與舊校園目錄等已集中見 [已移除與遷移](/zh-hant/docs/client/removed-and-migrated/)。

> [!IMPORTANT]
> 仍須遵守：不要把教務 Cookie 放到 Luotopia REST body/header 讓伺服器端代爬。

## 相關

- [API 對接](/zh-hant/docs/client/api-integration/)
- [校園功能](/zh-hant/docs/client/campus/)
- [已移除與遷移](/zh-hant/docs/client/removed-and-migrated/)
- 伺服器端 API
