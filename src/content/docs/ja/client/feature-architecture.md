---
title: "Flutter の機能別設計規約"
description: "機能別の構成、層の規則、移行時の例外"
sidebar:
  order: 4
  label: "機能別の規約"
---

社内の設計標準化計画 Phase 0/1 に基づきます。計画自体は非公開です。

## 目標構成

```text
lib/
  app/                 # ルーティング、シェル
  core/                # API クライアント、config、l10n、theme…
  features/
    <feature_name>/
      data/            # Repository、DTO マッピング、端末保存
      domain/          # エンティティ、状態、純粋ロジック（Dio/OpenAPI/Widget なし）
      presentation/    # pages、widgets、providers
  shared/              # 共通 UI・ツール
  toolkit/             # AI Agent ツールランタイム
    application/       # ツールと catalog の定義、runtime
    credentials/       # 認証情報 provider
    data/              # ツールアダプター
    upstream/          # ホストとの連携（apple_shortcuts）
```

## 規則

1. 業務処理は `features/<name>` に置きます。再利用する処理を `features/pages/...` の画面内に閉じ込めません。
2. `presentation` に API パスを書かず `data/*_repository.dart` を使います。
3. `domain` は `package:dio`、`package:openapi`、Flutter widget を import しません。
4. ネットワーク
   - 未ログイン・認証: `luotopiaBaseDioProvider` (`core/api/luotopia_http.dart`)
   - 業務: `dioProvider` / OpenAPI (`core/api/api_providers.dart`)
   - 公式サイト（更新、法律、関連リンク）: `package:http` + `AppConfig.siteBaseUrl`
5. 業務の `apiBaseUrl`（`customServerUrl` で変更可能）と公式サイトの `siteBaseUrl` を分けます。
6. 画面は 400 行未満を推奨します。超える場合は widget / notifier を分割します。
7. SnackBar は root messenger の [`showAppSnackBar*`](/ja/docs/client/components/) を優先します。
8. `toolkit/data` のアダプターは機能の data / domain を再利用できます。画面は `toolkit/application` の provider / runtime を使い、決済の引き渡しは `toolkit/data/payment_checkout_vault.dart` に限ります。他のアダプター内部に依存しません。`packages/` の `luotopia_toolkit_core` や `luotopia_agent_harness` に Flutter 非依存のエージェントとツールの中核を置きます。

## 移行状況

| 項目 | 状態 |
|---|---|
| `features/forum` | 独立済み |
| `features/course_review` | 独立済み |
| `features/course_space` | 独立済み（授業情報共有） |
| `features/social` | 独立済み（フォロー、ブロック、DM） |
| `features/account_center` | 独立済み（アカウント・認証情報） |
| `features/dining` | 独立済み、`sub_apps/dining` は入口のみ |
| `features/app_update` / `hot_update` | 独立済み |
| `features/pages/ai` | 将来の独立候補 |
| `features/weather` | 独立済み、キャンパスのカードが再利用 |
| `sub_apps/*` | キャンパスの[主要パス](/ja/docs/client/campus-sub-apps/) |
| `toolkit/` | AI エージェントのランタイム (application / credentials / data) |
| `packages/` | `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_virtual_cli` |

移行時は export 転送で import を維持し、一括改名を避けます。

## サーバー連携のチェックリスト

- [x] `apiBaseUrl` の統一
- [x] Auth Dio と業務 Dio を分離して循環依存を防止
- [x] Forum / CourseReview を独立
- [x] Auth domain models と data の分離
- [x] 公式サイトの各更新は業務 Dio を使わない
- [ ] OpenAPI をタグ別に絞って生成
- [ ] プロフィールやカバー画像など残りの連携

## 新機能のテンプレート

```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # 任意
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
