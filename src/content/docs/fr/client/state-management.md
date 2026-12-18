---
title: "Gestion d’état avec Riverpod"
description: "Providers, ViewModels et Notifiers"
sidebar:
  order: 5
  label: "Gestion d’état"
---

## Rôles
| API | Usage |
|---|---|
| `Provider` | Dépôts ou configuration sans état |
| `Notifier`, `AsyncNotifier` | État de page ou session, avec `autoDispose` en quittant la route |
| `ref.watch` | Abonnement pendant la construction |
| `ref.read` | Lectures ponctuelles et actions dans les rappels |
| `ref.listen` | Navigation et SnackBars |

Utilisez `showAppSnackBarText(context, …)` de `shared/presentation/widgets/app_snackbar.dart` dans les écouteurs ou rappels pour afficher les messages au-dessus des fenêtres.

## Modèle
Définissez contrats et entités dans domain, puis les dépôts dans data. Les Notifiers de présentation appellent les dépôts et exposent un état immuable. Les widgets observent cet état et appellent les méthodes des Notifiers.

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
`luotopiaAuthProvider` gère la connexion. `dioProvider` observe le jeton et `customServerUrl`. Voir [authentification](/fr/docs/client/auth/) et [intégration API](/fr/docs/client/api-integration/).
