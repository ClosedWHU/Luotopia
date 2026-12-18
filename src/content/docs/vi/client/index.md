---
title: "Phát triển ứng dụng"
description: "Tài liệu ứng dụng Flutter"
sidebar:
  order: 0
  label: "Tổng quan"
---

Ứng dụng đa nền tảng Flutter (Riverpod, Material 3, go_router) nằm trong `app/` của monorepo. Thanh bên sắp xếp theo thứ tự đọc.

| Mục tiêu | Tài liệu |
|---|---|
| Môi trường và máy chủ | [Thiết lập](/vi/docs/client/setup/) |
| Cấu trúc | [Kiến trúc](/vi/docs/client/architecture/) · [Thư mục](/vi/docs/client/project-structure/) · [Quy ước tính năng](/vi/docs/client/feature-architecture/) |
| UI | [Trạng thái](/vi/docs/client/state-management/) · [Thành phần](/vi/docs/client/components/) · [Nền tảng](/vi/docs/client/multi-platform/) |
| API | [Xác thực](/vi/docs/client/auth/) · [API](/vi/docs/client/api-integration/) |
| Trường | [Phát triển](/vi/docs/client/campus/) · [WHU](/vi/docs/client/campus-whu-auth/) · [Ứng dụng con](/vi/docs/client/campus-sub-apps/) · [WebView](/vi/docs/client/webview/) |
| Chức năng | [Mô-đun](/vi/docs/client/features/) · [Cập nhật](/vi/docs/client/updates/) · [Cấu hình từ xa](/vi/docs/client/cloud-control/) · [SDUI](/vi/docs/client/sdui/) |
| Kiểm tra | [Kiểm thử](/vi/docs/client/testing/) · [Di chuyển](/vi/docs/client/removed-and-migrated/) |

[Hướng dẫn sử dụng](/vi/docs/user/)

## Quy tắc bắt buộc

- Material 3, M3E loading, SnackBar qua `showAppSnackBar*`.
- API dùng `Authorization: Bearer`, không ký yêu cầu bằng HMAC.
- Phiên WHU chỉ lưu trên máy (`whu_auth`).
- Ứng dụng lấy thời tiết trực tiếp từ nhà cung cấp.
- Ứng dụng và tập lệnh cập nhật qua `www.whu.sb`, không qua `system/update`.
- [Phân lớp và di chuyển tính năng](/vi/docs/client/feature-architecture/).

Tài liệu công khai mô tả hợp đồng và ranh giới kỹ thuật. Không công bố khóa hay chi tiết giao thức bên thứ ba.
