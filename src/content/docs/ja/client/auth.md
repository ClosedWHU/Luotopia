---
title: "認証とアカウント"
description: "Luotopia JWT、WHU 教務セッション、開発用サーバー"
sidebar:
  order: 8
  label: "認証とアカウント"
---

認証情報も用途も異なるため、次の 2 系統を混用しないでください。

## 比較

| | WHU | Luotopia |
|---|---|---|
| コード | `features/whu_auth/` | `features/luotopia_auth/` |
| 用途 | 時間割、成績、座席、施設、E カードなど | コミュニティや評価の API |
| 保存 | 端末のセッション・Cookie | アクセス・更新トークン |
| Luotopia API への送信 | なし | Bearer |

[ユーザーガイド](/ja/docs/user/)

## Luotopia JWT

1. ログイン・登録: `LuotopiaAuthRepository` → identity
2. トークン → セキュアストレージ (`core/security`)
3. `api_providers.dart` → `Authorization: Bearer …`
4. 401 でインターセプターが `refreshSession` を呼び、成功なら再試行、失敗ならセッションを消去します。

`/api/v1/*` はサーバー側で許可した例外を除きログイン必須です。

## Base URL

| 設定 | 値 |
|---|---|
| `AppConfig.apiBaseUrl` | `https://luotopia-api-prod.tsinbei.cn` （ビルド時に `LUOTOPIA_API_URL` で変更可） |
| `customServerUrl` | Android エミュレーター `http://10.0.2.2:6262`, 実機 `http://<LAN-IP>:6262` |
| `AppConfig.siteBaseUrl` | `https://www.whu.sb` （更新、法的文書、関連リンク） |

**設定 → 開発者** は debug/profile で標準有効、安定版は `developer.channel` で許可します。`customServerUrl` は業務サーバーのみ変更し `siteBaseUrl` に影響しません。

## Luotopia のセキュリティ

`features/luotopia_auth/` はパスキー（パスワードレス、第二要素、追加認証）、TOTP、MFA 復旧コード、複数セッション管理（他端末のログアウト）、API Key + Secret の発行と管理、Ham OAuth2 の連携・解除も扱います。

## WHU 教務認証

ログイン画面と設定の WHU アカウントで `whu_auth` を使います。ネイティブ CAS、CAS TOTP、信頼済み端末、教務（datarepo）、自費紹介（zyfzzd）に対応します。長時間バックグラウンドにいた後はセッションを更新できます。学内 WebView は `AppWebViewPage` で Cookie とヘッダーを渡します。[教務認証](/ja/docs/client/campus-whu-auth/)

## 移行

[廃止と移行](/ja/docs/client/removed-and-migrated/)で共通 HMAC と旧ディレクトリを確認します。

> [!IMPORTANT]
> 教務 Cookie を Luotopia REST の本文やヘッダーに入れてサーバーに代理取得させないでください。

## 関連項目

[API](/ja/docs/client/api-integration/) · [キャンパス](/ja/docs/client/campus/) · [廃止と移行](/ja/docs/client/removed-and-migrated/)
