---
title: "Управление состоянием"
description: "Riverpod, ViewModel и Notifier"
sidebar:
  order: 5
  label: "Управление состоянием"
---

## Роли

| API | Назначение |
|---|---|
| `Provider` | Зависимости без состояния, конфигурация и репозитории |
| `Notifier` / `AsyncNotifier` | Состояние экрана или сеанса |
| `ref.watch` | Подписка в build и графе зависимостей |
| `ref.read` | Разовое чтение и действия в обработчиках |
| `ref.listen` | Побочные эффекты, навигация и SnackBar |

Для экранов включайте `autoDispose` для освобождения Notifier при выходе из маршрута. В `ref.listen` или обработчике вызывайте `showAppSnackBarText(context, …)` (`shared/presentation/widgets/app_snackbar.dart`), чтобы диалог не перекрывал сообщение.

## Порядок работы

1. domain — интерфейсы и сущности.
2. data — реализация репозитория.
3. Notifier в presentation вызывает репозиторий и публикует неизменяемый `State`.
4. Widget подписывается на состояние через `watch` и вызывает методы Notifier. Имена ниже условные.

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

`luotopiaAuthProvider` управляет входом, `dioProvider` следит за токеном и `customServerUrl`.

[Вход](/ru/docs/client/auth/) · [API](/ru/docs/client/api-integration/) · [Архитектура](/ru/docs/client/architecture/) · [Тесты](/ru/docs/client/testing/)
