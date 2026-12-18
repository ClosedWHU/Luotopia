---
title: "Riverpod 상태 관리"
description: "ViewModel 및 Notifier 규칙"
sidebar:
  order: 5
  label: "상태 관리"
---

## 역할

| API | 용도 |
|---|---|
| `Provider` | 상태 없는 의존성(저장소, 설정) |
| `Notifier` / `AsyncNotifier` | 화면·세션 상태 |
| `ref.watch` | build 및 의존성 그래프 구독 |
| `ref.read` | 콜백에서 작업 및 일회성 읽기 |
| `ref.listen` | 탐색, SnackBar 등 부수 효과 |

화면에서는 `autoDispose`로 이탈 시 해제합니다. 대화상자에 가려지지 않도록 `ref.listen` 또는 콜백에서 `showAppSnackBarText(context, …)`(`shared/presentation/widgets/app_snackbar.dart`)를 사용합니다.

## 패턴

domain에서 인터페이스와 엔티티를 정의하고 data에서 저장소를 구현합니다. presentation의 Notifier가 저장소를 호출하고 불변 `State`를 공개합니다. Widget은 `watch`와 Notifier 호출만 합니다. 다음은 구조 예시입니다.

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

## 인증과 API

`luotopiaAuthProvider`가 로그인 상태를 관리하고 `dioProvider`가 토큰과 `customServerUrl`을 구독합니다.

## 관련 항목

[인증](/ko/docs/client/auth/) · [API](/ko/docs/client/api-integration/) · [설계](/ko/docs/client/architecture/) · [테스트](/ko/docs/client/testing/)
