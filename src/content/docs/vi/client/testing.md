---
title: "Kiểm thử"
description: "Quy ước kiểm thử Flutter và các thư mục chính"
sidebar:
  order: 16
  label: "Kiểm thử"
---

## Lệnh

```bash
cd app
flutter test
# Ví dụ chạy riêng
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Ưu tiên `flutter test`. `dart test` có thể lỗi do phụ thuộc Flutter UI.

| Cấp | Phạm vi |
|---|---|
| Đơn vị | Quy tắc domain, chuyển đổi Dart, GPA, so sánh phiên bản |
| Widget | Đang tải, trống, lỗi |
| Tích hợp | Tùy chọn, giả lập mạng. `integration_test/` — smoke, AI stream, voice |

- Với ViewModel và Notifier dùng `ProviderContainer`, với `whu_auth` và Dio dùng mock thay mạng thật.
- Thường không cần kiểm thử chi tiết mã sinh trong `api_client` ở cấp đơn vị.
- Với hoạt ảnh liên tục như `AppLoadingIndicator`, `pumpAndSettle` có thể không kết thúc. Dùng `pump` với thời hạn hoặc mock.

## Ví dụ

| Thư mục | Kiểm tra |
|---|---|
| `test/features/hot_update/` | Chữ ký manifest và JSON chuẩn hóa |
| `test/features/app_update/` | So sánh phiên bản |
| `test/features/campus/` | Loại mục khỏi lưới và cấu hình bố cục |
| `test/features/item_detail/` | Sự kiện và hoạt ảnh |

[Trạng thái](/vi/docs/client/state-management/) · [Kiến trúc](/vi/docs/client/architecture/) · [Cập nhật](/vi/docs/client/updates/)
