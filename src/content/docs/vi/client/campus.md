---
title: "Phát triển dịch vụ trường"
description: "Ứng dụng con, whu_auth và WebView"
sidebar:
  order: 10
  label: "Dịch vụ trường"
---

Trang chính — `features/pages/campus/`. Mỗi thư mục cấp một tương ứng một ứng dụng con thực tế. Đặt mã hỗ trợ trong chính thư mục đó.

```text
lib/features/pages/campus/sub_apps/<name>/
```

[Danh mục](/vi/docs/client/campus-sub-apps/) · [WHU](/vi/docs/client/campus-whu-auth/) · [WebView](/vi/docs/client/webview/)

## Trình tự phát triển

1. Xác định có đổi trạng thái máy chủ hay không.
2. Kiểm tra đăng nhập và làm mới qua `whu_auth`.
3. Gửi yêu cầu và chuyển mô hình trong data.
4. Xử lý trạng thái tải, trống, lỗi và chưa đăng nhập.
5. Thêm tuyến cùng lối vào trên trang.

## Phân chia trách nhiệm

| Chức năng | Ứng dụng | Máy chủ |
|---|---|---|
| Thời khóa biểu | Trực tiếp WHU | Không nhận cookie |
| Phòng và dữ liệu chung | UI + API tùy chọn | `campus/*` |
| Thẻ E, ghế, sân | Phiên trên máy + WebView | Không giữ mật khẩu |
| Quyền đánh giá | Dữ liệu điểm tối thiểu | identity / course_review |
| Xe buýt | `CampusBusCard` + bố cục | Kết nối trực tiếp |
| Gói và tập lệnh | `www.whu.sb` | Ngoài `system` |

## Thẻ hoặc biểu tượng xe buýt

`campus_page.dart`

```text
showBusPreview = layout.showBusPreviewCard
```

- true — hiện thẻ, thêm `bus` vào `excludedAppIds`.
- false — ẩn thẻ, hiện biểu tượng trừ khi nằm trong `hiddenAppIds`.

Không ràng buộc thẻ với đăng nhập, nếu không công tắc sẽ vô hiệu khi chưa đăng nhập. Đặt công tắc dưới thẻ thời tiết và xe buýt, trên thanh sửa lưới.

[Đăng nhập](/vi/docs/client/auth/) · [Mô-đun](/vi/docs/client/features/) · [Hướng dẫn](/vi/docs/user/)
