---
title: "Chức năng đã bỏ và di chuyển"
description: "Giao thức, thư mục và hành vi cũ của ứng dụng"
sidebar:
  order: 17
  label: "Di chuyển"
---

Áp dụng quy ước hiện tại cho mã ứng dụng mới, không theo nhánh cũ.

## HMAC

| Trước đây | Hiện nay |
|---|---|
| `X-Api-Sign`, `X-Api-Ts`, `api_secret` | HTTPS + `Authorization: Bearer <token>` |

Không còn ký nội dung bằng HMAC chung. Thông tin riêng từng người dùng `X-Api-Key` / `X-Api-Secret` chỉ dành cho tích hợp có phạm vi quyền hẹp.

## Thư mục trường

Một số trang và chức năng nhập môn đã chuyển vào `features/pages/campus/sub_apps/`. [Bảng di chuyển](/vi/docs/client/campus-sub-apps/#di-chuyển). Dùng `sub_apps/timetable/course_import/` thay cho thư mục riêng `sub_apps/course_import/`.

## Kênh

Bản release/stable không tự loại bản thử nghiệm. Quyết định do `receivePrereleaseUpdates` (mặc định bật). [Cập nhật](/vi/docs/client/updates/)

## Giới hạn

Không dựa vào API chưa công bố, cờ gỡ lỗi, tên cầu nối WebView nội bộ hay import cũ dù còn export chuyển tiếp. Không gửi cookie WHU đến API Luotopia.

[Tài khoản](/vi/docs/client/auth/) · [API](/vi/docs/client/api-integration/)
