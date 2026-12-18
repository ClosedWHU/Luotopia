---
title: "廃止と移行"
description: "クライアントで廃止されたプロトコル、ディレクトリ、挙動"
sidebar:
  order: 17
  label: "廃止と移行"
---

クライアントのみを対象とします。新規実装は古い文書やブランチを使わず、現行の規約に従ってください。

## 共通 HMAC 署名

| 旧方式 | 現行方式 |
|---|---|
| `X-Api-Sign` / `X-Api-Ts`、固定の共通 `api_secret` | HTTPS + `Authorization: Bearer <token>`、必要ならユーザー別 API 認証情報 |

業務リクエストの本文に共通 HMAC を付けません。`X-Api-Key` / `X-Api-Secret` は権限を絞った個別の連携用です。

## キャンパスの旧構成

時間割取り込みなどは `features/pages/campus/sub_apps/` に移行しました。[移行表](/ja/docs/client/campus-sub-apps/#移行表)を確認し、`sub_apps/course_import/` を新設せず `sub_apps/timetable/course_import/` に置いてください。

## 更新の旧判定

Release / stable でもチャンネルでプレビューを除外しません。標準でオンの `receivePrereleaseUpdates` で決まります。[更新](/ja/docs/client/updates/)

## 避けること

- 未公開の業務 API、デバッグスイッチ、内部 WebView ブリッジ名への依存
- Luotopia API への WHU Cookie 送信
- 移行中の export 転送があっても旧パスから import すること

## 関連項目

[認証](/ja/docs/client/auth/) · [API](/ja/docs/client/api-integration/)
