---
title: "Cập nhật ứng dụng và cập nhật nóng"
description: "Phạm vi app_update, hot_update và trang chính thức"
sidebar:
  order: 15
  label: "Cập nhật"
---

Hai cơ chế độc lập, truy cập trang chính thức mà không qua `system` trên máy chủ `:6262`.

| | Ứng dụng | Cập nhật nóng |
|---|---|---|
| Mã | `features/app_update` | `features/hot_update` |
| Tệp | APK, gói máy tính | Tập lệnh phân tích JS |
| URL | `GET /api/releases/latest` | `/hot-update/manifest.json` |
| Kiểm tra | Không | Ed25519 + checksum + sandbox |

## Kiểm tra phiên bản

- **Cài đặt → Giới thiệu → Kiểm tra cập nhật**. Có thể nhắc nhẹ khi khởi động.
- `receivePrereleaseUpdates` (mặc định bật) thêm `?prerelease=1`. [Thay đổi logic kênh](/vi/docs/client/removed-and-migrated/#kênh).
- Nếu chưa có bản ổn định và đã tắt bản thử nghiệm, `not_found` hiện thành lỗi kiểm tra.

## Cập nhật nóng

`DefaultScripts` tích hợp trong gói. Tập lệnh từ xa được tải, xác minh chữ ký và chạy trong sandbox trước khi lưu đệm. Nếu thiếu cả bản tích hợp và bộ nhớ đệm, `getScript` trả chuỗi rỗng không ném ngoại lệ. Cài đặt hiện “Thiếu trên máy · Đám mây vN”. Khi thêm `ParserNames` nên thêm tập lệnh dự phòng và bảo đảm lỗi không làm treo UI. Tài liệu công khai chỉ mô tả quy trình và lỗi, không chứa khóa riêng hoặc toàn bộ tập lệnh.

[Mô-đun](/vi/docs/client/features/) · [Cài đặt](/vi/docs/user/settings/)
