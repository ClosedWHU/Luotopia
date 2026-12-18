---
title: "アーキテクチャ概要"
description: "feature-first、MVVM、Riverpod"
sidebar:
  order: 2
  label: "アーキテクチャ概要"
---

機能別に整理した軽量 MVVM と Riverpod を採用しています。

## 層構造

| 層 | 責務 |
|---|---|
| `presentation` | 画面、部品、ViewModel/Notifier。UI 状態の調整のみ |
| `domain` | エンティティ、規則、リポジトリのインターフェース。Flutter UI に依存しない |
| `data` | DTO、Mapper、端末・ネットワークのリポジトリ実装 |

起動、ルーティング、共通 Shell は `app/` で組み立てます。

## [ディレクトリ構成](/ja/docs/client/project-structure/)

```mermaid
flowchart TB
  UI[presentation / pages]
  VM[Notifier / ViewModel]
  DOM[domain]
  DATA[data]
  CORE[core]
  UI --> VM
  VM --> DOM
  DATA --> DOM
  VM --> DATA
  UI --> CORE
```

## [状態管理](/ja/docs/client/state-management/)

画面には `Notifier` / `AsyncNotifier` と `autoDispose`、依存注入には `Provider` / `NotifierProvider` を使います。単発は `ref.read`、ビルド中の購読は `ref.watch` です。

## ネットワーク

- Dio: `core/api/api_providers.dart`
- OpenAPI: `core/api_client`
- Bearer + 401 時の更新
- 公式サイトの静的ファイル・Pages Function: `http` + `AppConfig.siteBaseUrl`

[API](/ja/docs/client/api-integration/) · [認証](/ja/docs/client/auth/) · [更新](/ja/docs/client/updates/)

## UI

Material 3 と M3E を使います。共通部品は `shared` または機能内の widgets、全体の SnackBar は `showAppSnackBar*` / `rootScaffoldMessengerKey` です。

## 関連項目

[UI](/ja/docs/client/components/) · [機能別の規約](/ja/docs/client/feature-architecture/) · [機能一覧](/ja/docs/client/features/) · [キャンパス](/ja/docs/client/campus/) · `app/lib/README.md`
