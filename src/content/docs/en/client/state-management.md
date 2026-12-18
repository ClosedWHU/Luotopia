---
title: "Riverpod state management"
description: "Providers, ViewModels and Notifiers"
sidebar:
  order: 5
  label: "State management"
---

## Roles
| API | Usage |
|---|---|
| `Provider` | Stateless repositories or configuration |
| `Notifier`, `AsyncNotifier` | Page or session state, preferably `autoDispose` on route exit |
| `ref.watch` | Subscribe during build |
| `ref.read` | One-off reads and actions in callbacks |
| `ref.listen` | Navigation and SnackBars |

Use `showAppSnackBarText(context, …)` from `shared/presentation/widgets/app_snackbar.dart` in listeners or callbacks so dialogs do not cover messages.

## Pattern
Define contracts and entities in domain. Implement repositories in data. Presentation Notifiers call repositories and expose immutable state. Widgets watch state and call Notifier methods.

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

## API
`luotopiaAuthProvider` manages login. `dioProvider` watches the token and `customServerUrl`. See [authentication](/en/docs/client/auth/) and [API integration](/en/docs/client/api-integration/).
