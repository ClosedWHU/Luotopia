---
title: "キャンパス機能の開発"
description: "ミニアプリ、whu_auth、WebView の規約"
sidebar:
  order: 10
  label: "キャンパス"
---

入口は `features/pages/campus/` です。各ミニアプリは次の直下に専用ディレクトリを 1 つ持ち、補助コードもその中に置きます。

```text
lib/features/pages/campus/sub_apps/<name>/
```

[ミニアプリ](/ja/docs/client/campus-sub-apps/) · [教務認証](/ja/docs/client/campus-whu-auth/) · [WebView](/ja/docs/client/webview/)

## 開発手順

1. リモート状態を変えるかで照会型と操作型を区別します。
2. `whu_auth` でログイン確認と更新を行います。
3. data 層でリクエストとモデル変換を行います。
4. 読み込み中、空、エラー、未ログインを表示します。
5. ルートと入口を同時に追加します。

## サーバーとの分担

| 機能 | クライアント | サーバー |
|---|---|---|
| 個人の時間割 | 教務に直結 | Cookie を受け取らない |
| 空き教室など | UI と任意の API | `campus/*` |
| E カード、座席、施設 | 主に端末セッションと WebView | パスワードを預からない |
| 評価資格 | 端末成績から最小限を同期 | identity / course_review |
| バス | `CampusBusCard` と表示設定 | 経由しない |
| アプリとスクリプトの更新 | `www.whu.sb` | `system` の対象外 |

## バスカードとグリッド

`campus_page.dart`

```text
showBusPreview = layout.showBusPreviewCard
```

- true: カードを表示し `excludedAppIds` に `bus` を含めます。
- false: カードを隠し `hiddenAppIds` にない限りアイコンを表示します。

未ログインでも切り替えが効くようログインで制限しません。スイッチは天気・バスカードの下、グリッド編集バーの上に置きます。

## 関連項目

[認証](/ja/docs/client/auth/) · [機能一覧](/ja/docs/client/features/) · [ユーザーガイド](/ja/docs/user/)
