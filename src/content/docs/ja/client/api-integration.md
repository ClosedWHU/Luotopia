---
title: "API 連携"
description: "Dio、Bearer JWT、customServerUrl"
sidebar:
  order: 9
  label: "API 連携"
---

## 規約

| 項目 | 場所と挙動 |
|---|---|
| Dio | `core/api/api_providers.dart` |
| OpenAPI | `core/api_client/`, 授業情報共有: `packages/luotopia_course_api` |
| Luotopia | `features/luotopia_auth/` |
| JWT | `Authorization: Bearer <token>` |
| クライアント | `luotopiaClientIdentityInterceptor` → `X-App-Version` (`1.4.0+42`), `X-App-Platform` (android/ios/…), バージョン付き User-Agent |
| `DPoP` (RFC 9449) | `core/api/dpop_interceptor.dart` が端末鍵で証明を署名。ログイン・更新時に `cnf.jkt` で紐付け、以後は所有を証明。鍵のない旧版は通常の Bearer |
| 401 | 更新後に再試行 |
| 426 | `UpgradeGateInterceptor` → `AppUpgradeGate.onUpgradeRequired` → 閉じられない更新ダイアログ |
| Deprecation/Sunset | `onDeprecated` → sunset ごとに週 1 回まで通知 |
| サーバー | `customServerUrl` |
| HMAC | 業務 API は使用しない。座席予約など第三者の署名は別。保護操作には `X-Altcha` |
| HTTP | `package:http` （公式サイトの更新、関連リンク） |

`core/api/altcha_interceptor.dart` の `AltchaInterceptor` は `luotopiaBaseDioProvider` / 業務 Dio でログイン、登録、メール確認コード送信などのチャレンジを解き、署名とは別の証明 `X-Altcha` を付けます。

`core/api/upgrade_gate.dart` のインターセプターと `AppUpgradeGate` が 426 / `Deprecation` を監視します。`AppUpdateStartupTask` が起動時に `features/app_update/presentation/upgrade_gate_binding.dart` を登録します。更新確認とインストーラーを再利用し、426 中も公式サイトのリリース API は利用できます。

## Base URL

業務 Dio と公式サイトの `siteBaseUrl` は分離します。[認証](/ja/docs/client/auth/#base-url)

## 接続例

```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → 再試行
```

## セキュリティ

本番は HTTPS、ユーザー JWT とサーバー側の認可を使用します。教務 Cookie は `whu_auth` に限定します。

## 連携チェック

- [ ] `/health` に接続可能
- [ ] 開発者 URL のポート = `server.port`
- [ ] ログイン後に Bearer を付与

## 関連項目

[環境構築](/ja/docs/client/setup/) · [認証](/ja/docs/client/auth/)
