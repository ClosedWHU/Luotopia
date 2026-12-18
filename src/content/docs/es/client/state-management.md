---
title: "Estado con Riverpod"
description: "ViewModel y Notifier"
sidebar:
  order: 5
  label: "Estado con Riverpod"
---

## Funciones

| API | Uso |
|---|---|
| `Provider` | Dependencias sin estado, como repositorios y configuración |
| `Notifier` / `AsyncNotifier` | Estado de pantalla o sesión |
| `ref.watch` | Suscripción en build y dependencias |
| `ref.read` | Acciones o lecturas puntuales en callbacks |
| `ref.listen` | Efectos como navegación o SnackBar |

Usa `autoDispose` para liberar el Notifier al salir. En `ref.listen` o callbacks usa `showAppSnackBarText(context, …)` de `shared/presentation/widgets/app_snackbar.dart` para que los diálogos no oculten el mensaje.

## Patrón

Define interfaces y entidades en domain. Implementa repositorios en data. El Notifier de presentation llama al repositorio y expone un `State` inmutable. El widget observa el estado y llama a métodos del Notifier. Ejemplo ilustrativo:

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

## Sesión y API

`luotopiaAuthProvider` gestiona la sesión. `dioProvider` observa el token y `customServerUrl`.

[Autenticación](/es/docs/client/auth/) · [API](/es/docs/client/api-integration/) · [Arquitectura](/es/docs/client/architecture/) · [Pruebas](/es/docs/client/testing/)
