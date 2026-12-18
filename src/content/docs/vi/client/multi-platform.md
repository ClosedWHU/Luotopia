---
title: "Hỗ trợ đa nền tảng"
description: "Phân nhánh, HarmonyOS và màn hình rộng"
sidebar:
  order: 7
  label: "Hỗ trợ đa nền tảng"
---

## Nguyên tắc

Ưu tiên bố cục linh hoạt trên thiết bị di động. Màn hình rộng có thể dùng NavigationRail hoặc thanh bên. Trên máy tính cần phản hồi khi rê chuột và lấy tiêu điểm, ví dụ `InkWell`.

> [!NOTE]
> Đã bỏ Flutter Web, gồm `web/`, đích biên dịch và `kIsWeb` trong `lib`. Hỗ trợ Android, iOS, Windows, macOS, Linux, HarmonyOS NEXT (ohos).

## Chọn nền tảng

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // Máy tính
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

Ưu tiên dữ liệu cho khác biệt tính năng. Trường `ohosSafe` của `CampusGridApp` (`campus_grid_app.dart`) đặt trong `campus_page.dart`. `campus_apps_grid.dart` lọc trên ohos các thao tác chưa hỗ trợ như trả tiền điện nước và mạng theo `ohosSafe: false`.

| Tính năng | Đặc điểm |
|---|---|
| Xe buýt | Chỉ theo `layout.showBusPreviewCard`. Màn hình rộng có thể đặt cạnh thời tiết |
| fjs | Mã gốc và FFI, hỗ trợ ohos — `lib/core/scripting/fjs_runtime.dart` |
| Cập nhật | Tệp phát hành trên trang chính thức theo nền tảng |
| Tiện ích | Chỉ một số nền tảng |
| `ohos/` | Dự án riêng, cờ `*Safe`, aTrust VPN (`ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets`), làm rối mã ArkTS. Biên dịch qua `tool/ohos/build.ps1` (thử lại một lần nếu HAP lỗi), `tool/ohos/BUILD.md` |

[UI](/vi/docs/client/components/) · [Cập nhật](/vi/docs/client/updates/) · [Trường](/vi/docs/client/campus/)
