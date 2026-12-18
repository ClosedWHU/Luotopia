---
title: API 對接
description: Dio、Bearer JWT、customServerUrl
sidebar:
  order: 9
  label: API 對接
---

## 約定

| 項 | 位置 / 行為 |
|----|-------------|
| Dio（業務） | `core/api/api_providers.dart` |
| OpenAPI 生成 | `core/api_client/`（主）；課程資訊共享另用 `packages/luotopia_course_api` 生成用戶端 |
| 珞家登入 | `features/luotopia_auth/` |
| 認證頭 | `Authorization: Bearer <token>` |
| 用戶端標識頭 | `X-App-Version`（`1.4.0+42`）、`X-App-Platform`（android/ios/…）；由 `luotopiaClientIdentityInterceptor` 連同版本化 User-Agent 一並打上 |
| 持有證明 | `DPoP`（RFC 9449）：`core/api/dpop_interceptor.dart` 用裝置金鑰簽發證明；登入/重新整理時綁定令牌（`cnf.jkt`），後續請求證明持有；舊用戶端無金鑰則退化為普通 bearer |
| 401 | refresh 後重試 |
| 426 | 版本門禁拒絕：`UpgradeGateInterceptor` 觸發 `AppUpgradeGate.onUpgradeRequired`，彈不可關閉的升級對話框 |
| Deprecation/Sunset | 版本棄用公告：同上攔截器觸發 `onDeprecated`，按 sunset 每周至多提示一次 |
| 自訂伺服器 | 開發者 `customServerUrl` |
| 請求籤名 | **無 HMAC**（個別校園第三方如座位預約另有 HMAC，與業務伺服器無關）；受保護操作經 Altcha 攔截器附帶 `X-Altcha` 人機校驗證明 |
| 官網 HTTP | `package:http`（更新、熱更新、友情連結等） |

人機校驗：`core/api/altcha_interceptor.dart`（`AltchaInterceptor`）在 `luotopiaBaseDioProvider` / 業務 Dio 上求解 Altcha 挑戰並附帶 `X-Altcha`（登入、註冊、發電子郵件驗證碼等受保護操作）。這不是請求籤名，見 伺服器端 · 人機校驗。

版本門禁：`core/api/upgrade_gate.dart`（攔截器 + `AppUpgradeGate` 回呼）監聽伺服器端的 426/`Deprecation` 信號；UI 綁定在 `features/app_update/presentation/upgrade_gate_binding.dart`，由 `AppUpdateStartupTask` 在啟動時安裝（升級流程復用發佈檢查 + 安裝器，426 期間發佈介面走官網域名不受門禁影響）。伺服器端策略見 伺服器端 · 用戶端版本兼容門禁。

伺服器端總覽：API 使用指南。

## Base URL

見 [認證 · Base URL](/zh-hant/docs/client/auth/#base-url)。業務 Dio 與官網 `siteBaseUrl` 分離。

## 接線示意

```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → 重試
```

## 安全邊界

1. 生產 HTTPS
2. 使用者 JWT + 伺服器端鑒權
3. 教務 Cookie 只在 `whu_auth`

## 聯調清單

- [ ] `/health` 通
- [ ] 開發者 URL = `server.port`
- [ ] 登入後帶 Bearer

## 相關

- [環境搭建](/zh-hant/docs/client/setup/)
- [認證](/zh-hant/docs/client/auth/)
- 伺服器端安全
