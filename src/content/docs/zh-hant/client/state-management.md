---
title: 狀態管理（Riverpod）
description: Riverpod 與 ViewModel / Notifier 約定
sidebar:
  order: 5
  label: 狀態管理
---

## 角色

| 概念 | 用法 |
|------|------|
| `Provider` | 無狀態依賴（Repository、設定） |
| `Notifier` / `AsyncNotifier` | 頁面或工作階段狀態 |
| `ref.watch` | build / 依賴圖訂閱 |
| `ref.read` | 回呼里發動作、讀一次性 |
| `ref.listen` | 副作用（導覽、SnackBar） |

頁面級 Notifier 建議 **`autoDispose`**，離開路由釋放。

**SnackBar**：在 `ref.listen` / 回呼里用 `showAppSnackBarText(context, …)`（`shared/presentation/widgets/app_snackbar.dart`），避免 dialog / root 導覽下被擋住。

## 模式

1. domain 定義介面與實體
2. data 實現倉儲
3. presentation 的 Notifier 調倉儲，暴露不可變 `State`
4. Widget 只 `watch` 狀態、呼叫 Notifier 方法

示例類名以儲存庫為準；下面僅為結構示意：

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

## 與認證 / API

- `luotopiaAuthProvider` 管登入態
- `dioProvider` watch token 與 `customServerUrl`

見 [認證](/zh-hant/docs/client/auth/) · [API 對接](/zh-hant/docs/client/api-integration/)。

## 相關

- [架構](/zh-hant/docs/client/architecture/)
- [測試](/zh-hant/docs/client/testing/)
