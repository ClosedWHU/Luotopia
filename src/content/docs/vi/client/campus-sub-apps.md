---
title: "Danh mục ứng dụng con"
description: "Cấu trúc sub_apps và ranh giới dùng chung"
sidebar:
  order: 12
  label: "Danh mục ứng dụng con"
---

Đường dẫn tính từ `app/lib/`.

## Tệp

- `features/pages/campus/presentation/pages/campus_page.dart` — thời tiết, xe buýt và lưới.
- `features/pages/campus/sub_apps/` — mỗi thư mục cấp một chứa một ứng dụng con và mã hỗ trợ.
- `features/campus_bus/` — dữ liệu và thẻ xe buýt ngoài `sub_apps`.
- `features/pages/campus/README.md` — quy ước.

## `sub_apps/`

| Thư mục | Chức năng |
|---|---|
| `timetable/` | Thời khóa biểu và `course_import/` |
| `score/` | Điểm và bảng điểm |
| `study_status/` | Tiến độ học |
| `empty_classroom/` | Phòng trống |
| `seat_reservation/` | Đặt ghế thư viện |
| `sports_reservation/` | Sân thể thao |
| `lepao/` | Lepao, lịch sử, đường chạy và tải lên |
| `luojia_ecard/` | Thẻ E WebView |
| `water_control/` | Mã lấy nước |
| `school_net/` | Mạng trường |
| `medical_service/` | Báo cáo bệnh viện và tập lệnh cập nhật nóng |
| `calendar/` | Lịch năm học |
| `email/` | Thư WHU |
| `messages/` | Tin nhắn |
| `bus/` | Trang xe buýt đầy đủ |
| `zhihui_luojia/` | Smart Luojia WebView |
| `library/` | Mượn sách OPAC và nhắc hạn trả |
| `vpn/` | aTrust VPN (`flutter_sangfor_atrust`, `flutter_sangfor` chỉ cho proxy HTTP trong ứng dụng) |
| `water_electric_fee/` | Thanh toán điện nước |
| `campus_map/` | Bản đồ trường |
| `major_info/` | Ngành và chương trình đào tạo |
| `dining/` | Nhà ăn, dữ liệu và domain trong `features/dining/` |
| `chaoxing/` | Chaoxing, môn, điểm danh và video |
| `cs_eban/` | CS Yiban, xét thưởng |
| `cg/` | Xiji, thực hành và môn học |
| `ebike/` | Xe đạp điện Zhiyin / Mango |

Mã và thứ tự do `gridApps` trong `campus_page.dart` và bố cục người dùng quyết định. Chỉ tạo lớp cần thiết.

- `presentation/` — trang, thành phần và ViewModel. Trang đơn giản chỉ cần lớp này.
- `domain/` — mô hình, ca sử dụng, giao diện kho dữ liệu.
- `data/` — dịch vụ, bộ điều hợp, nguồn dữ liệu và triển khai kho.

## Mã dùng chung

Ứng dụng con có thể phụ thuộc các mô-đun sau. Không cho phép chiều ngược lại.

- `features/whu_auth/`, `features/luotopia_auth/`
- `features/hot_update/`, `features/components/wallpaper/`
- `shared/presentation/widgets/app_web_view_page.dart`
- `shared/domain/`, `shared/data/` (sự kiện, môn học)

## Di chuyển

| Đường dẫn cũ | Đường dẫn mới |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## Ứng dụng mới

1. Triển khai đầy đủ trong `sub_apps/<name>/`.
2. Thêm mục vào `gridApps` (`campus_page.dart`).
3. Đăng ký tuyến tại `app_route_paths.dart` + `campus_*_routes`. Giữ tương thích liên kết sâu và cập nhật import.
4. Với tập lệnh cập nhật nóng, đồng bộ `ParserNames` và [manifest trang chính thức](/vi/docs/client/updates/).

[Trường](/vi/docs/client/campus/) · [Mô-đun](/vi/docs/client/features/)
