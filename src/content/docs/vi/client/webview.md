---
title: "Quy ước trang WebView"
description: "Tích hợp AppWebViewPage"
sidebar:
  order: 13
  label: "WebView"
---

Trang mới nên dùng `AppWebViewPage` để dùng chung xử lý tải, lỗi, quay lại và làm mới.

## Ranh giới nền tảng

Trang chỉ dùng lớp trừu tượng `AppWebViewController` (`shared/presentation/widgets/webview/app_web_view_types.dart`). Các nền tảng Flutter tiêu chuẩn dùng `zikzak_inappwebview` (Windows — WebView2, Linux — WPE đóng gói sẵn). OpenHarmony dùng danh sách phụ thuộc tương thích riêng. Mã nghiệp vụ không phụ thuộc kiểu của plugin.

`zikzak_inappwebview` 6.4.1 hỗ trợ cookie và hồ sơ Windows, chặn điều hướng, tập lệnh đầu tài liệu và HTTP origin với `loadData(baseUrl)`. Trên Windows, trang và thao tác cookie cùng đợi `AppWindowsWebViewEnvironment`. Khi xóa theo máy chủ, xóa mọi đường dẫn của máy chủ đó và giữ phiên các máy chủ khác. Môi trường tiến trình WebView2 nhận cấu hình proxy VPN hiện tại khi tạo lần đầu. Muốn đổi cần khởi động lại ứng dụng.

Bản Windows ghim [bản sửa điều hướng #450](https://github.com/arrrrny/zikzak_inappwebview/pull/450). Bản này sửa lỗi treo lần chặn đầu và mất chính sách khi điều hướng sau đó trong 6.4.1. Gỡ Git override tạm khi bản sửa được phát hành.

## Vòng đời

- `AppWebViewPage` tạo và giữ `AppWebViewController`, mặc định bật JavaScript.
- Android — `controller.configureAndroid(useWideViewPort: true, textZoom: 100, ...)`.
- Chuẩn bị CAS trước lần điều hướng đầu. Trang chung quản lý thanh tiêu đề, tải, tiến trình, lỗi khung chính, làm mới, chặn và tải lại kèm tiêu đề.
- Khi quay lại ưu tiên `goBack()`, nếu không có lịch sử thì thoát trang.

Mặc định `primeCampusSession: true` gọi `whuAuthProvider.primeCasCookiesForWebView(controller)` để đưa cookie WHU CAS vào WebView. Nếu không có phiên hợp lệ, mở ẩn danh. Với trang tuyệt đối không được truy cập phiên WHU, đặt rõ `primeCampusSession: false`.

Lớp chung không kiểm tra hay chuyển hướng đăng nhập, không phân tích URL nghiệp vụ, cookie, thông điệp JS hoặc chèn tập lệnh nghiệp vụ. Dùng callback của trang. Gỡ lỗi WebView trong tùy chọn nhà phát triển chỉ để chẩn đoán. Với thông báo dùng UI trang hoặc `showAppSnackBar*` (root), vì Scaffold lồng có thể thiếu messenger.

## Trang cơ bản

```dart
return AppWebViewPage(
  title: 'Tiêu đề',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

`showRefresh: false` ẩn nút làm mới.

## Đăng nhập và chuẩn bị phiên

Không lặp lại thao tác chuẩn bị CAS tự động. Trong `initialRequest` kiểm tra đăng nhập và quyền dịch vụ. Nếu chưa đủ điều kiện, trả về `null` và hiển thị hướng dẫn qua trạng thái trang và `overlayBuilder`.

```dart
return AppWebViewPage(
  title: 'Dịch vụ trường',
  preparingMessage: 'Đang chuẩn bị ứng dụng…',
  loadingMessage: 'Đang tải ứng dụng…',
  initialRequest: (controller) async {
    if (!isAuthenticated) {
      setState(() => needsLogin = true);
      return null;
    }

    return AppWebViewRequest(uri: entryUri);
  },
  overlayBuilder: (context, state, controller) {
    if (!needsLogin) {
      return null;
    }
    return LoginRequiredOverlay(onLogin: openLoginPage);
  },
);
```

> [!NOTE]
> Nếu cần chuẩn bị thủ công, truyền `AppWebViewController` vào `whuAuthProvider.primeCasCookiesForWebView(controller)`. Không có phiên CAS hợp lệ sẽ ném `WhuAuthException`.

## Tiêu đề HTTP

Trang nghiệp vụ đặt UA, `X-Requested-With`, `Referer`. Lớp chung tránh vòng lặp chặn.

```dart
return AppWebViewPage(
  title: 'Thẻ E',
  initialRequest: (controller) async {
    await controller.setUserAgent(smartCampusUserAgent);
    return AppWebViewRequest(
      uri: entryUri,
      headers: smartCampusHeaders(entryUri),
    );
  },
  onNavigationRequest: (request, controller) {
    final uri = Uri.tryParse(request.url);
    if (uri == null || uri.scheme != 'https') {
      return const AppWebViewNavigationAction.prevent();
    }
    if (shouldReloadWithHeaders(uri)) {
      return AppWebViewNavigationAction.reloadWithHeaders(
        uri,
        smartCampusHeaders(uri),
      );
    }
    return const AppWebViewNavigationAction.navigate();
  },
);
```

## JS Bridge

Đăng ký kênh trong `onControllerCreated`, chèn tập lệnh riêng của dịch vụ trong `onPageFinished`. Tên trong ví dụ chỉ minh họa.

```dart
return AppWebViewPage(
  title: 'Trang dịch vụ',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // Đăng nhập và phiên
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // Tên do dịch vụ đặt
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // Tập lệnh của dịch vụ
  },
);
```

Callback cầu nối có thể mở hộp thoại, ghi vào kho hoặc gọi `showAppSnackBar*`. Giữ quy tắc trong dịch vụ. Không công bố toàn bộ tập lệnh hoặc bộ chọn DOM nội bộ của trường.

## Kiểm tra

- Chỉ tạo bộ điều khiển trong `AppWebViewPage`.
- Không lặp UI tải, lỗi, quay lại và làm mới.
- Đăng nhập, tiêu đề và cầu nối JS chỉ qua callback.
- Không ghi cookie, mã truy cập, mã sinh viên, tên và dấu vân tay thiết bị vào mã hoặc tài liệu.
- Với CAS dùng `whu_auth` thay vì ghép cookie trên trang.
