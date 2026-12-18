---
title: "テスト"
description: "Flutter テストの規約と主なディレクトリ"
sidebar:
  order: 16
  label: "テスト"
---

## コマンド

```bash
cd app
flutter test
# 対象を絞る例
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Flutter UI への依存で `dart test` が失敗する場合があるため `flutter test` を優先します。

## 推奨事項

| 種別 | 対象 |
|---|---|
| 単体 | domain の規則、純粋な Dart 変換、GPA、バージョン比較 |
| Widget | 読み込み中、空、エラーなど主要画面の状態 |
| 結合 | 任意。ネットワークはモック。`integration_test/` に smoke、AI stream、voice がある |

- ViewModel / Notifier は `ProviderContainer` でテストし、`whu_auth` と Dio はモックにします。
- 生成された `api_client` の実装詳細は通常テスト不要です。
- `AppLoadingIndicator` など継続するアニメーションで `pumpAndSettle` が終わらない場合は `pump` とタイムアウト、またはモックを使います。

## 既存テスト

| パス | 対象 |
|---|---|
| `test/features/hot_update/` | manifest 署名 / canonical JSON |
| `test/features/app_update/` | バージョン比較 |
| `test/features/campus/` | グリッドの除外とレイアウト |
| `test/features/item_detail/` | 予定とアニメーション |

## 関連項目

[状態管理](/ja/docs/client/state-management/) · [設計](/ja/docs/client/architecture/) · [更新](/ja/docs/client/updates/)
