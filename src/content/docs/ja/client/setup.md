---
title: "環境構築"
description: "Flutter のインストール、実行、バックエンド連携"
sidebar:
  order: 1
  label: "環境構築"
---

## 前提条件

Flutter 3.x / Dart 3.x、VS Code または Android Studio、エミュレーターまたは実機を用意します。

## インストールと実行

> [!IMPORTANT]
> `lib/core/l10n/arb` は `ClosedWHU/Luotopia-i18n` の Git サブモジュールです。翻訳ファイルを取得するため `git clone --recurse-submodules` を使うか、クローン後に `git submodule update --init` を実行してください。

```bash
cd app
flutter pub get
flutter run
```

### Android リリースビルド

```bash
# Windows：標準では arm64 のみ（大半の実機）
build-release.bat
# すべての ABI：build-release.bat all
```

`--obfuscate` とデバッグ情報の分割が有効です。Cargo/fjs の長時間のビルドキャッシュを `flutter clean` で消さないよう `.gitignore` の `.cargo-target` を使います。

iOS は `app/build-ios*.sh`、Windows MSIX は `pubspec` の `msix_config` など、リポジトリのスクリプトを参照してください。

### HarmonyOS NEXT

非公式 SDK の OH Flutter 3.35 を使います。制約は `pubspec.yaml`、手順は `tool/ohos/BUILD.md`、入口は `tool/ohos/build.ps1` / `tool/ohos/env.ps1` です。

## バックエンド連携

1. サーバーを起動します（例：ポート 6262）。
2. debug/profile では開発者モードが標準でオンです。安定版はリモート設定 `developer.channel` で許可します。
3. 開発者設定で認証と業務 API の URL を統一します。標準ポートは Auth と OpenAPI で異なる場合があります。
   - Android エミュレーター: `http://10.0.2.2:6262`
   - 実機: `http://<PC-LAN-IP>:6262`
4. 必要なら LAN で `:6262/health` を探します。

更新と関連リンクは引き続き `https://www.whu.sb` にアクセスします。

## OpenAPI クライアント

`lib/core/api_client`（`dart-dio` + built_value）を再生成するには `app/` で実行します。

```powershell
pwsh tool/generate_openapi_client.ps1
```

1. `go run scripts/export_openapi.go` → `server/openapi.json`
2. openapi-generator → `lib/core/api_client` (`app/openapitools.json`, 7.23.0)
3. `dart pub get` → `build_runner build` → `dart fix` → `dart format`

生成物を手で編集せず、採用前に `dart analyze` を実行します。`lib/` のみ追跡し、`.openapi-generator/`、`build/`、`.dart_tool/`、`doc/`、`test/` は除外します。詳細は `server/scripts/README.md` の OpenAPI contract を参照してください。

## よくある質問

| 問題 | 対処 |
|---|---|
| iOS | `cd ios && pod install` |
| 接続失敗 | ポート、ファイアウォール、同じ LAN か確認 |
| 401 | 更新処理、サーバー時刻とキーを確認 |
| Release の更新確認失敗 | [更新](/ja/docs/client/updates/)の prerelease と公式 API を確認 |

## 関連項目

[認証](/ja/docs/client/auth/) · [API](/ja/docs/client/api-integration/) · [更新](/ja/docs/client/updates/) · [ユーザーガイド](/ja/docs/user/)
