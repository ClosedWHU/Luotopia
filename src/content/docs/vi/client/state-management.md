---
title: "Quản lý trạng thái"
description: "Quy ước Riverpod, ViewModel và Notifier"
sidebar:
  order: 5
  label: "Quản lý trạng thái"
---

## Vai trò

| API | Cách dùng |
|---|---|
| `Provider` | Phụ thuộc không trạng thái, cấu hình và kho dữ liệu |
| `Notifier` / `AsyncNotifier` | Trạng thái trang hoặc phiên |
| `ref.watch` | Theo dõi trong build và đồ thị phụ thuộc |
| `ref.read` | Đọc một lần và gọi hành động trong callback |
| `ref.listen` | Hiệu ứng phụ, điều hướng và SnackBar |

Với trang, dùng `autoDispose` để giải phóng Notifier khi rời tuyến. Trong `ref.listen` hoặc callback, gọi `showAppSnackBarText(context, …)` (`shared/presentation/widgets/app_snackbar.dart`), để hộp thoại không che thông báo.

## Luồng xử lý

1. domain — giao diện và thực thể.
2. data — triển khai kho dữ liệu.
3. Notifier trong presentation gọi kho và cung cấp `State` bất biến.
4. Widget theo dõi trạng thái qua `watch` và gọi phương thức Notifier. Tên bên dưới chỉ minh họa.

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

`luotopiaAuthProvider` quản lý đăng nhập, `dioProvider` theo dõi mã và `customServerUrl`.

[Đăng nhập](/vi/docs/client/auth/) · [API](/vi/docs/client/api-integration/) · [Kiến trúc](/vi/docs/client/architecture/) · [Kiểm thử](/vi/docs/client/testing/)
