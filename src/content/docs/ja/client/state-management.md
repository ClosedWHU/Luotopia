---
title: "Riverpod による状態管理"
description: "ViewModel と Notifier の規約"
sidebar:
  order: 5
  label: "状態管理"
---

## 役割

| API | 用途 |
|---|---|
| `Provider` | 状態を持たない依存先（リポジトリ、設定） |
| `Notifier` / `AsyncNotifier` | 画面・セッションの状態 |
| `ref.watch` | build と依存グラフの購読 |
| `ref.read` | コールバックからの操作と単発読み取り |
| `ref.listen` | 画面遷移、SnackBar などの副作用 |

画面では `autoDispose` で離脱時に解放します。ダイアログに隠れないよう `ref.listen` やコールバックで `showAppSnackBarText(context, …)`（`shared/presentation/widgets/app_snackbar.dart`）を使います。

## パターン

domain でインターフェースとエンティティを定義し、data でリポジトリを実装します。presentation の Notifier がリポジトリを呼び、不変の `State` を公開します。Widget は `watch` と Notifier の呼び出しに限定します。以下は構造の例です。

```dart
@immutable
class ExampleState {
  const ExampleState({this.loading = false});
  final bool loading;
  ExampleState copyWith({bool? loading}) =>
      ExampleState(loading: loading ?? this.loading);
}

class ExampleNotifier extends Notifier<ExampleState> {
  @override
  ExampleState build() => const ExampleState();

  Future<void> load() async {
    state = state.copyWith(loading: true);
    // await repo...
    state = state.copyWith(loading: false);
  }
}
```

## 認証と API

`luotopiaAuthProvider` がログイン状態を管理し、`dioProvider` がトークンと `customServerUrl` を監視します。

## 関連項目

[認証](/ja/docs/client/auth/) · [API](/ja/docs/client/api-integration/) · [設計](/ja/docs/client/architecture/) · [テスト](/ja/docs/client/testing/)
