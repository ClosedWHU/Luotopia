---
title: "Xác thực WHU cho dịch vụ trường"
description: "Tích hợp whu_auth cho ứng dụng đọc và ghi"
sidebar:
  order: 11
  label: "Xác thực WHU"
---

Hướng dẫn tích hợp đăng nhập tập trung CAS và hệ thống học vụ WHU.

## Cấu trúc

`MVVM + feature-first`. Trang trường — `lib/features/pages/campus/`, đăng nhập — `lib/features/whu_auth/`. Nhập môn học ở `sub_apps/timetable/course_import/`. Trang và ViewModel quản lý tương tác và trạng thái, domain chứa mô hình và quy tắc, data xử lý yêu cầu, phân tích và tích hợp bên ngoài.

## Tái sử dụng phiên

Không sao chép logic đăng nhập WebView, đọc cookie, chuyển hướng và duy trì phiên. Dùng `whu_auth`.

1. Người dùng đăng nhập CAS bằng WebView trong trang tài khoản WHU.
2. Ứng dụng lưu cookie CAS để đổi lấy phiên học vụ.
3. Trước yêu cầu, lấy phiên được cấp quyền qua cổng xác thực. **Luôn đóng sau khi dùng.**

Trang kiểm tra đăng nhập trước và hướng dẫn mở tài khoản WHU nếu cần. Dịch vụ dữ liệu chỉ nhận phiên đã cấp quyền, không phụ thuộc ngữ cảnh UI.

## Truy vấn

Có thể lưu kết quả cục bộ mà không đổi trạng thái từ xa. Với điểm, mở trang từ lưới, kiểm tra WHU, lấy phiên, truy vấn qua dịch vụ và chuyển phản hồi thành mô hình trang. Với lịch học, chuyển lịch cá nhân thành thời khóa biểu và sự kiện cục bộ cho trang chủ và danh sách.

- Trang trường chỉ hiển thị lối vào và điều hướng.
- Trang dịch vụ phân biệt chưa đăng nhập, đang tải, lỗi, trống và thành công.
- Để dịch vụ dữ liệu tạo yêu cầu phức tạp và phân tích phản hồi gốc.
- Giữ mô hình riêng trong ứng dụng con, mô hình dùng chung trong `shared`.

Áp dụng cho phòng trống, lịch toàn trường và danh sách học liệu nếu chỉ đọc.

## Dịch vụ tương tác

Với đặt ghế, đặt sân, mã thanh toán thẻ E và gia hạn sách trong `sub_apps/library` cần xử lý thay đổi trên máy chủ.

- Hiện trạng thái và hậu quả. Yêu cầu xác nhận hoặc ghi rõ thao tác đặt, hủy, gia hạn và thanh toán.
- Tách phương thức đọc và gửi. Sau khi gửi hãy tải lại. Không lưu thành công vĩnh viễn khi máy chủ chưa xác nhận.
- Tắt nút trong khi gửi và hiện chỉ báo. Khi lỗi hãy giải thích, cho thử lại hoặc trở về trạng thái an toàn.

ViewModel phân biệt tải ban đầu, sẵn sàng, đang gửi, tải lại sau thành công, gửi lỗi và hết phiên.

## Trình tự phát triển

1. Xác định cần CAS hay quyền học vụ.
2. Thêm mục lưới và tuyến.
3. Tạo mô hình domain tối thiểu.
4. Tách dịch vụ dữ liệu học vụ.
5. Lấy phiên qua cổng trong UI hoặc ViewModel rồi gọi dịch vụ.
6. Xử lý đầy đủ trạng thái trang.
7. Chỉ chuyển phần dùng chung vào `shared`.

## Lỗi và kiểm tra

Nếu chưa đăng nhập, hướng dẫn đăng nhập. Khi cookie CAS hết hạn hoặc cấp quyền thất bại, yêu cầu đăng nhập lại hoặc thử lại. Phân biệt lỗi API với phản hồi bất thường như trang đăng nhập, trang lỗi HTML hay trường thay đổi. Không bỏ qua lỗi hoặc để lộ cookie và bí mật trên giao diện hay nhật ký.

Kiểm tra tái sử dụng mã nhập và dịch vụ, MVVM, cổng xác thực, đóng phiên và tách nghiệp vụ khỏi mã xác thực. Có thể ghi đang phát triển cho mục tạm. Dịch vụ thật phải có lối vào, tuyến, trang, dịch vụ, mô hình và xử lý lỗi.
