---
title: "Bản đồ mô-đun"
description: "Tính năng đã có và đang phát triển"
sidebar:
  order: 14
  label: "Mô-đun"
---

Nguồn chính — `app/README.md`.

## Tính năng hiện có

| Đường dẫn | Chức năng |
|---|---|
| `pages/campus/sub_apps/timetable`, lưới trang chủ | Lịch WHU, WakeUp và chỉnh sửa |
| `sub_apps/score` | Điểm |
| `sub_apps/study_status` | Tiến độ học |
| `sub_apps/empty_classroom` | Phòng trống |
| `sub_apps/seat_reservation` | Đặt ghế |
| `sub_apps/sports_reservation` | Sân thể thao |
| `luojia_ecard`, `ecard_paycode` | Thẻ E và mã thanh toán |
| `campus_bus` + `sub_apps/bus`, `campus_page` | Xe buýt, thẻ hoặc biểu tượng |
| `sub_apps/medical_service` | Bệnh viện và cập nhật tập lệnh medical |
| `sub_apps/school_net` | Mạng và thanh toán |
| `sub_apps/water_control` | Mã lấy nước |
| `sub_apps/water_electric_fee` | Điện nước |
| `sub_apps/email`, `messages` | Thư và tin nhắn |
| `sub_apps/zhihui_luojia` | Smart Luojia |
| `sub_apps/calendar` | Lịch năm học |
| `sub_apps/campus_map` | Bản đồ vectơ, vệ tinh, POI, xe buýt và xe đạp điện |
| `sub_apps/major_info` | Ngành và chương trình |
| `sub_apps/library` | Mượn sách OPAC và nhắc hạn |
| `sub_apps/chaoxing` | Chaoxing, môn, điểm danh và video |
| `sub_apps/cs_eban` | CS Yiban, khen thưởng |
| `sub_apps/cg` | Xiji, thực hành và môn |
| `sub_apps/ebike` | Xe đạp điện Zhiyin / Mango |
| `features/dining` + `sub_apps/dining` | Nhà ăn |
| `features/weather` | Thời tiết |
| `pages/list`, `item_editor`, `item_detail` | Danh sách, sự kiện và lời nhắc |
| `pages/ai` + cài đặt AI | Hội thoại AI và nhận dạng giọng nói ASR |
| `pages/ai` + `lib/toolkit` | AI hỗ trợ trả tiền điện nước và mạng qua cổng |
| `features/course_space` | Cộng tác theo lớp học phần |
| `features/social` | Theo dõi, chặn và tin nhắn riêng |
| `features/account_center` | Bộ điều hợp tài khoản và xác thực |
| `sub_apps/vpn` (`flutter_sangfor_atrust`) | aTrust VPN |
| Các trang cài đặt | Hình nền và chủ đề |
| `features/app_update` → `GET /api/releases/latest` | Cập nhật gói |
| `features/hot_update` → `/hot-update/manifest.json` | Cập nhật tập lệnh phân tích JS |
| `core/cloud_control` + `core/config/sub_app_config.dart` | Cờ tính năng và ứng dụng con |

## Đang phát triển

| Tính năng | Trạng thái |
|---|---|
| Diễn đàn | Máy chủ `forum`, ứng dụng `features/forum/` (danh sách, bài viết, thông báo, bài cá nhân, quản lý. Bật thẻ ẩn trong cài đặt điều hướng) |
| Học dự thính | Chưa có mục riêng. Chia sẻ môn học và lịch toàn trường đang phát triển |

Dịch vụ trường mới cần đủ lối vào, tuyến, trang, dữ liệu và trạng thái lỗi.

[Trường](/vi/docs/client/campus/) · [Cập nhật](/vi/docs/client/updates/) · [Thư mục](/vi/docs/client/project-structure/) · [Hướng dẫn](/vi/docs/user/)
