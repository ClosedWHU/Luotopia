---
title: "Estado com Riverpod"
description: "ViewModel e Notifier"
sidebar:
  order: 5
  label: "Estado com Riverpod"
---

## Funções

| API | Uso |
|---|---|
| `Provider` | Dependências sem estado, como repositórios e configuração |
| `Notifier` / `AsyncNotifier` | Estado de tela ou sessão |
| `ref.watch` | Observação em build e dependências |
| `ref.read` | Ações ou leituras pontuais em callbacks |
| `ref.listen` | Efeitos como navegação ou SnackBar |

Use `autoDispose` para liberar o Notifier ao sair. Em `ref.listen` ou callbacks use `showAppSnackBarText(context, …)` de `shared/presentation/widgets/app_snackbar.dart` para que os diálogos não ocultem a mensagem.

## Padrão

Defina interfaces e entidades em domain. Implemente repositórios em data. O Notifier de presentation chama o repositório e expõe um `State` imutável. O widget observa o estado e chama métodos do Notifier. Exemplo ilustrativo:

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

## Sessão e API

`luotopiaAuthProvider` gerencia a sessão. `dioProvider` observa o token e `customServerUrl`.

[Autenticação](/pt/docs/client/auth/) · [API](/pt/docs/client/api-integration/) · [Arquitetura](/pt/docs/client/architecture/) · [Testes](/pt/docs/client/testing/)
