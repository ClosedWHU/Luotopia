---
title: "クライアント開発"
description: "Flutter クライアントのドキュメント"
sidebar:
  order: 0
  label: "概要"
---

Flutter アプリ（Riverpod + Material 3 + go_router）のコードはモノレポの `app/` にあります。サイドバーは推奨の読み順です。

| 目的 | ドキュメント |
|---|---|
| 環境・連携 | [環境構築](/ja/docs/client/setup/) |
| 構成 | [設計](/ja/docs/client/architecture/) · [ディレクトリ](/ja/docs/client/project-structure/) · [機能別の規約](/ja/docs/client/feature-architecture/) |
| 状態・UI | [状態管理](/ja/docs/client/state-management/) · [UI](/ja/docs/client/components/) · [マルチプラットフォーム](/ja/docs/client/multi-platform/) |
| ログイン・API | [認証](/ja/docs/client/auth/) · [API 連携](/ja/docs/client/api-integration/) |
| 学内サービス | [キャンパス](/ja/docs/client/campus/) · [教務認証](/ja/docs/client/campus-whu-auth/) · [ミニアプリ](/ja/docs/client/campus-sub-apps/) · [WebView](/ja/docs/client/webview/) |
| 機能と配信 | [機能一覧](/ja/docs/client/features/) · [更新](/ja/docs/client/updates/) · [リモート設定](/ja/docs/client/cloud-control/) · [SDUI](/ja/docs/client/sdui/) |
| 保守 | [テスト](/ja/docs/client/testing/) · [廃止と移行](/ja/docs/client/removed-and-migrated/) |

[ユーザーガイド](/ja/docs/user/)

## 必須規約

- UI は Material 3、M3E 読み込み表示、SnackBar は `showAppSnackBar*` を使います。
- 業務 API は `Authorization: Bearer` で認証し、リクエストに HMAC 署名は付けません。
- WHU 教務セッションは端末内のみ（`whu_auth`）。天気は外部から直接取得します。
- アプリとスクリプトの更新元は公式サイト `www.whu.sb` です。業務サーバーの `system/update` は使いません。
- [機能別の規約](/ja/docs/client/feature-architecture/)で各層と移行状況を確認してください。公開範囲は契約と実装の境界までで、外部プロトコルの詳細や秘密鍵は含みません。
