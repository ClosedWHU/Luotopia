---
title: "リモート設定"
description: "core/cloud_control によるミニアプリの切り替えとパラメーター配信"
sidebar:
  order: 18
  label: "リモート設定"
---

新バージョンを配布せずに機能や値を変更します。`core/cloud_control/` が設定を取得し、`user_id`、`role`、フラグの初期値の順で適用します。ロールは `permission` グループの `admin` のような単独コードでも `beta:cohort_a` のようなグループ指定でも照合できます。

## ファイル

- `lib/core/cloud_control/`: `cloud_control_api.dart`, `cloud_control_controller.dart`, `cloud_control_cache.dart`, `cloud_control_keys.dart`, `cloud_control_models.dart`, `cloud_control_defaults.dart`, `cloud_control_platform.dart`, `cloud_control_providers.dart` (`core/cloud_control/README.md`)
- `lib/core/config/sub_app_config.dart` → `subAppConfigProvider`
- 管理画面: `features/admin/presentation/cloud_control/`

## キー

| キー | 用途 |
|---|---|
| `subapp.*` | 学内ミニアプリの表示 (`subapp.bus`, `subapp.dining`, `subapp.ebike`, `subapp.courseSharing`) |
| `courseSharing.*` | 機能とパラメーターの例 |
| `developer.channel` | 安定版の開発者ツール。標準で無効。管理者に昇格せずロールや利用者単位で許可可能 |

標準値はサーバーが配信し、接続できないときは端末の `_defaults.dart` を使います。

## 利用方法

`subAppEnabledProvider(<id>)` と `SubAppIds.*` で表示を判定します。ohos では [`*Safe`](/ja/docs/client/multi-platform/) も確認します。

## 関連項目

[機能一覧](/ja/docs/client/features/) · [キャンパス](/ja/docs/client/campus/)
