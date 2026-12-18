---
title: "Tích hợp API"
description: "Dio, Bearer JWT, customServerUrl"
sidebar:
  order: 9
  label: "Tích hợp API"
---

## Quy ước

| Thành phần | Vị trí và hành vi |
|---|---|
| Dio | `core/api/api_providers.dart` |
| OpenAPI | `core/api_client/`, riêng chia sẻ thông tin môn dùng `packages/luotopia_course_api` |
| Đăng nhập Luotopia | `features/luotopia_auth/` |
| Xác thực | `Authorization: Bearer <token>` |
| Ứng dụng | `luotopiaClientIdentityInterceptor` thêm `X-App-Version` (`1.4.0+42`), `X-App-Platform` (android/ios/…) và phiên bản vào User-Agent |
| `DPoP` (RFC 9449) | `core/api/dpop_interceptor.dart` ký bằng khóa thiết bị. Khi đăng nhập và làm mới, liên kết mã qua `cnf.jkt`. Yêu cầu sau chứng minh quyền sở hữu. Ứng dụng cũ không có khóa dùng bearer. |
| 401 | Làm mới mã và thử lại |
| 426 | `UpgradeGateInterceptor` → `AppUpgradeGate.onUpgradeRequired` → hộp thoại cập nhật bắt buộc |
| Deprecation/Sunset | `onDeprecated` — cảnh báo tối đa mỗi tuần một lần cho từng mốc ngừng hỗ trợ |
| Máy chủ tùy chỉnh | `customServerUrl` |
| Chữ ký | Không dùng HMAC chung. Dịch vụ ngoài như đặt chỗ có thể dùng HMAC riêng. |
| Trang chính thức | `package:http` (cập nhật, tập lệnh, liên kết) |

`AltchaInterceptor` (`core/api/altcha_interceptor.dart`) trong `luotopiaBaseDioProvider` / Dio giải thử thách Altcha khi đăng nhập, đăng ký và gửi mã qua email. Tiêu đề `X-Altcha` xác minh người dùng, không ký yêu cầu.

`core/api/upgrade_gate.dart` theo dõi 426 / `Deprecation`. `AppUpdateStartupTask` gắn UI từ `features/app_update/presentation/upgrade_gate_binding.dart`. Dùng lại kiểm tra phát hành và trình cài đặt. Miền trang chính thức vẫn truy cập được khi có 426.

## Base URL

[Xác thực](/vi/docs/client/auth/#base-url) — Dio độc lập với `siteBaseUrl`.

```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → thử lại
```

## Bảo mật và kiểm tra

Khi triển khai dùng HTTPS, JWT người dùng và kiểm tra quyền trên máy chủ. Cookie học vụ chỉ ở `whu_auth`.

- [ ] `/health` phản hồi.
- [ ] Cổng URL khớp `server.port`.
- [ ] Gửi Bearer sau đăng nhập.

[Thiết lập](/vi/docs/client/setup/) · [Xác thực](/vi/docs/client/auth/)
