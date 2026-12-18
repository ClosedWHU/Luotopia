---
title: "アプリとスクリプトの更新"
description: "app_update、hot_update、公式サイトの役割"
sidebar:
  order: 15
  label: "更新"
---

次の 2 つは使い分けてください。

| | アプリ更新 | ホットアップデート |
|---|---|---|
| コード | `features/app_update` | `features/hot_update` |
| 配信物 | APK、デスクトップパッケージなど | JS 解析スクリプト |
| URL | `GET /api/releases/latest` | `/hot-update/manifest.json` |
| 検証 | 認証不要 | Ed25519、チェックサム、サンドボックステスト |

どちらも公式サイトから取得し、業務サーバー `:6262` の `system` は経由しません。

## アプリの更新確認

- **設定 → アプリについて → 更新を確認**。起動時に案内することもあります。
- 開発者設定 `receivePrereleaseUpdates`（標準でオン）で `?prerelease=1` の有無を決めます。[旧判定の移行](/ja/docs/client/removed-and-migrated/#更新の旧判定)を参照してください。
- 正式版がなくベータ版を除外すると `not_found` となり確認失敗を表示します。

## ホットアップデート

- `DefaultScripts` はビルドに含める予備スクリプトです。
- ダウンロード → 署名確認 → サンドボックス → ディスクキャッシュの順です。
- 標準版もキャッシュもなければ `getScript` は例外を投げず空文字を返し、設定には端末版なし・クラウド vN と表示します。
- `ParserNames` 追加時は可能なら標準版を用意し、少なくとも例外で UI や読み込みが止まらないようにします。

公開文書は処理と失敗時の挙動のみ記載し、秘密鍵やスクリプト全文を掲載しません。

## 関連項目

[機能一覧](/ja/docs/client/features/) · [設定](/ja/docs/user/settings/)
