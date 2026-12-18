---
title: "Thiết lập môi trường"
description: "Cài Flutter, chạy và kết nối máy chủ"
sidebar:
  order: 1
  label: "Thiết lập môi trường"
---

## Yêu cầu

Flutter 3.x / Dart 3.x, VS Code hoặc Android Studio, trình giả lập hoặc máy thật.

## Chạy

> [!IMPORTANT]
> `lib/core/l10n/arb` — mô-đun con `ClosedWHU/Luotopia-i18n`. Dùng `git clone --recurse-submodules` hoặc sau khi sao chép chạy `git submodule update --init`, nếu không trình tạo bản dịch sẽ thiếu tệp ARB.

```bash
cd app
flutter pub get
flutter run
```

### Android Release

Trên Windows, lệnh `build-release.bat` mặc định tạo arm64 cho đa số thiết bị, `build-release.bat all` — mọi ABI. Đã bật `--obfuscate` và tách thông tin gỡ lỗi. Bộ nhớ đệm Cargo/fjs tại `.cargo-target` (xem `.gitignore`) được giữ qua `flutter clean`.

iOS — `app/build-ios*.sh`, Windows MSIX — `msix_config` trong `pubspec`.

### HarmonyOS NEXT

OH Flutter 3.35 (SDK không chính thức, giới hạn trong `pubspec.yaml`). `tool/ohos/build.ps1` / `tool/ohos/env.ps1`, xem `tool/ohos/BUILD.md`.

## Kết nối máy chủ

1. Khởi động máy chủ, ví dụ cổng **6262**.
2. Chế độ nhà phát triển mặc định bật với debug/profile, bản ổn định cần `developer.channel`.
3. Đặt URL chung trong cài đặt nhà phát triển vì cổng Auth và OpenAPI mặc định có thể khác nhau. Giả lập — `http://10.0.2.2:6262`, máy thật — `http://<LAN-IP>:6262`.
4. Tùy chọn dò trong mạng nội bộ `:6262/health`.

Cập nhật, tập lệnh và liên kết vẫn tải từ `https://www.whu.sb`.

## OpenAPI

Trong `app/` chạy lệnh tạo ứng dụng khách `lib/core/api_client` (`dart-dio` + built_value).

```powershell
pwsh tool/generate_openapi_client.ps1
```

1. `go run scripts/export_openapi.go` → `server/openapi.json`.
2. openapi-generator → `lib/core/api_client` (7.23.0, `app/openapitools.json`).
3. `dart pub get`, `build_runner build`, `dart fix`, `dart format`.

Không sửa thủ công. Chỉ đưa vào Git `lib/`. Bỏ qua `.openapi-generator/`, `build/`, `.dart_tool/`, `doc/`, `test/`. Trước khi dùng chạy `dart analyze`. Chi tiết — OpenAPI contract, `server/scripts/README.md`.

## Chẩn đoán

| Sự cố | Cách xử lý |
|---|---|
| Phụ thuộc iOS | `cd ios && pod install` |
| Không kết nối | Cổng, tường lửa, cùng mạng |
| Lặp 401 | refresh, giờ và khóa máy chủ |
| Lỗi cập nhật Release | prerelease, [API trang chính thức](/vi/docs/client/updates/) |

[Đăng nhập](/vi/docs/client/auth/) · [API](/vi/docs/client/api-integration/) · [Hướng dẫn](/vi/docs/user/)
