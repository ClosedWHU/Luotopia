---
title: "Quyền riêng tư và dữ liệu"
description: "Lưu trữ, truyền dữ liệu, cập nhật và đo lường"
sidebar:
  order: 10
  label: "Quyền riêng tư và dữ liệu"
---

Đây là bản tóm tắt. Xem nội dung chính thức trong **Giới thiệu → Pháp lý**.

## Trên thiết bị

| Dữ liệu | Cách xử lý |
|---|---|
| Thời khóa biểu, điểm, lịch | Mặc định lưu cục bộ. Khi đổi máy cần xuất hoặc nhập lại |
| Phiên WHU | Cookie và phiên học vụ không gửi lên Luotopia |
| Đồng bộ quyền đánh giá | Khi bạn chủ động đồng bộ, máy chủ Luotopia xác minh điểm bằng vé WHU dùng một lần. Hồ sơ học lưu riêng, điểm số khớp được đưa vào thống kê ẩn danh. Không gửi mật khẩu hay cookie học vụ |
| Khóa và hội thoại AI | Lưu cục bộ, yêu cầu gửi thẳng đến nhà cung cấp đã chọn |
| Công cụ AI trong trường, gồm khám bệnh và thanh toán | Chi tiết xét nghiệm, chẩn đoán, hóa đơn, mã đơn và số tiền liên quan được gửi kèm yêu cầu đến mô hình bên thứ ba bạn chọn và ghi vào nhật ký trên máy. Mặc định bật, không có công tắc riêng |
| Truy cập mạng | Mặc định bật. Nội dung trang web được lưu là dữ liệu không đáng tin trong vùng làm việc cục bộ, không đưa vào hội thoại |
| Mật khẩu VPN | Chỉ lưu lâu dài trong kho an toàn nếu chọn ghi nhớ, chỉ gửi cho máy chủ VPN |
| Thông tin đơn thanh toán | Lưu tạm rồi xóa khi chuyển sang cổng thanh toán |
| Bộ nhớ đệm tập lệnh | Tải từ trang chính thức, kiểm tra chữ ký |

## Máy chủ Luotopia

| Dữ liệu | Mục đích |
|---|---|
| Đăng nhập, hồ sơ và phiên | Tài khoản Luotopia |
| Diễn đàn và đánh giá | Cần đăng nhập |
| Quyền đánh giá | Dữ liệu tối thiểu như mã môn, không có cookie học vụ |
| Mã thông báo đẩy | Đăng ký thiết bị nếu bật |

## Trang chính thức và bên thứ ba

| Nội dung | Nơi nhận |
|---|---|
| Kiểm tra cập nhật | API `releases` của trang chính thức |
| Danh sách và tập lệnh | Tài nguyên tĩnh trên trang chính thức |
| Thời tiết | API đã chọn |
| Hội thoại và dữ liệu trường mà công cụ dùng | API mô hình AI |
| Xác thực aTrust và lưu lượng đường hầm | Máy chủ VPN |
| Tài liệu pháp lý và liên kết | Trang tĩnh chính thức |

Tùy chỉnh máy chủ Luotopia trong chế độ nhà phát triển không đổi địa chỉ trang chính thức. Thanh toán điện nước và mạng diễn ra ở cổng của trường hoặc bên thứ ba. Luotopia không giữ tiền.

## Đo lường

Phân tích, báo cáo sự cố và hiệu năng **mặc định tắt**. Bạn có thể bật trong cài đặt quyền riêng tư tùy phiên bản.

## Xem thêm

[Tài khoản](/vi/docs/user/accounts/) · [Cài đặt](/vi/docs/user/settings/) · [Câu hỏi thường gặp](/vi/docs/user/faq/)
