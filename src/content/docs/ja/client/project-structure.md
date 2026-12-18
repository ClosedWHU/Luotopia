---
title: "ディレクトリ構成"
description: "app/ の役割、app/lib の層と依存方向"
sidebar:
  order: 3
  label: "ディレクトリ構成"
---

`app/lib/` → `app/lib/README.md`

## app/lib/

```text
app/lib/
├── main.dart
├── app/              # 起動、ルーティング、Shell、組み立て
├── core/             # 業務に依存しない基盤
├── features/         # 機能ごとに分割（画面、アカウント、天気など）
├── shared/           # 共通のドメインモデルと UI
└── toolkit/          # AI Agent ツールランタイム（application / credentials / data / upstream）
```

- `toolkit/data/`: ツールアダプター (`payment_checkout_vault.dart`, `water_electric_adapters.dart`, `school_net_adapters.dart`)
- `toolkit/application/`: ツールとカタログ定義
- `toolkit/credentials/`: 認証情報の provider
- `toolkit/upstream/`: ホスト連携 (`apple_shortcuts/`)

## app/

| ディレクトリ | 用途 | パスの制約 |
|---|---|---|
| `lib/` | アプリ本体 | — |
| `test/`, `integration_test/` | 単体、Widget、結合テスト | `lib/` と同一構成とは限らない。検索は `app/DEVELOPMENT.md` のテスト配置を参照 |
| `tool/` | 開発者がローカルで使うビルド、生成、初期設定、パッチ、コミット前の検証 | `tool/ohos/` HarmonyOS, `tool/luotopia_lints/` lint, `tool/reference/` バイナリ資料, `tool/oneoff/` 単発用（README 以外は Git 対象外） |
| `scripts/` | CI から実行。カバレッジ統合と絞り込み、Runner の空き容量確保、Windows ビルド前のパッチとステージング | 移動前に `app/.github/workflows/pr-ci.yml` と公式サイトの `app-release.yml` を修正 |
| `packaging/` | デスクトップ配布用テンプレートとスクリプト (`winget/`, `scoop/`, `aur/`, `linux/`, deb / AppImage / Flatpak / .desktop) | 宣言的データが中心のため `tool/` と分離。参照元: `app-release.yml`, `test/app/aur_packaging_test.dart`, `packaging/aur/render.sh`. `packaging/README.md` |
| `fastlane/` | Apple Match, `apple_build` / `apple_upload` / `apple_distribute` / `apple_status` | CI は規定位置で `bundle exec fastlane <lane>` を実行。`fastlane/lib/apple_release.rb` の `ROOT` は `__dir__` の 2 階層上. `fastlane/README.md` |
| `native/` | Rust `key_obfuscator` | `tool/build_key_obfuscator.*` で OS ごとに事前ビルド |
| `packages/` | `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_core`, `luotopia_toolkit_virtual_cli` | `pubspec.yaml` の path 依存 |
| `assets/` | 実行時の資産とオフライン既定値 `assets/config/feature_defaults.json` | `tool/check_sub_app_gates.*` とコミット前フックでミニアプリの初期値を検証 |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | OS 別プロジェクト | `ohos/README.md` |
| `.github/` | `flutter-ci`, `pr-ci`, `prebuilt-natives-trigger`, `semgrep-reaper` | Apple・デスクトップを含む配布処理は公式サイト側 |
| `.githooks/` | `pre-commit` でミニアプリの設定を検証し、ステージ済み Dart に `dart fix` + `dart format` | `tool/bootstrap_workspace.*` → `core.hooksPath`. CI でも再検証 |
| `docs/` | relay、ウィジェットの対応表など | ドキュメントサイト `../docs` とは別 |

`lib/core/l10n/arb` は Weblate で管理する独立サブモジュール [Luotopia-i18n](https://github.com/ClosedWHU/Luotopia-i18n) です。文言はそこで変更し別途コミットして、`tool/flutter_l10n.sh`（`flutter gen-l10n`）で `lib/core/l10n/generated/` を再生成します。

ルート設定: `pubspec.yaml` (`msix_config`), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, `Gemfile` + `.ruby-version` (fastlane / CocoaPods), `.gitmodules`, `.gitattributes` (`* text=auto eol=lf`).

## core/

テーマ、l10n、ストレージ、通信、設定、OS 対応、`AppIcons` などを置きます。時間割や予定の規則、画面固有の UI は含めません。

## features/

| 場所 | 内容 |
|---|---|
| `features/pages/` | home, list, campus, settings, ai, weather… |
| `features/luotopia_auth/` | Luotopia アカウント |
| `features/whu_auth/` | WHU 教務認証 |
| `features/weather/` | 天気（外部と直接通信） |
| `features/campus_bus/` | バスのデータとカード |
| `features/app_update/` | アプリ更新確認 (Pages Function) |
| `features/hot_update/` | スクリプト更新 (manifest + Ed25519) |
| `features/forum/`, `course_review/`, `course_space/`, `social/`, `dining/` | その他の独立機能 |
| `features/account_center/` | 複数アカウントと認証情報の統合 |
| `features/ecard_paycode/` | E カード決済コード |

各画面で `presentation` / `domain` / `data` を必要に応じて作り、空の層は作りません。`features/pages/campus/sub_apps/<name>/` は入口と 1 対 1 で対応します。

## shared/

共通エンティティ、リポジトリのインターフェース、値オブジェクト、再利用可能な業務部品を置きます。起動処理や画面全体の Scaffold は含めません。

## 依存方向

```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

`domain` から `presentation` や `data` に依存させません。機能間の密結合を避け、共通処理は `shared/` に置きます。

## ルーティング

`app/lib/app/router/app_route_paths.dart` にパス定数を定義し、`campus_*_routes`、`settings_*_routes` で別々に登録します。

## 関連項目

[設計](/ja/docs/client/architecture/) · [機能一覧](/ja/docs/client/features/)
