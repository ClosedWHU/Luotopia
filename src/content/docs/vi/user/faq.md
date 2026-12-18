---
title: "Câu hỏi thường gặp"
description: "Nhập dữ liệu, lời nhắc, thanh toán và đổi máy"
sidebar:
  order: 11
  label: "Câu hỏi thường gặp"
---

## Không nhập được lịch học hoặc điểm

Kiểm tra đăng nhập trong **Cài đặt → Tài khoản WHU** và kết nối đến hệ thống học vụ. Nhập CAPTCHA nếu cần. Nếu hệ thống đang bảo trì, thử lại sau. Nếu vẫn lỗi, đăng xuất WHU, đăng nhập lại rồi nhập lại dữ liệu.

## Mã thanh toán không hợp lệ

Mở lại **Mã thanh toán thẻ E**. Không dùng ảnh chụp cũ. Kiểm tra đăng nhập WHU và giờ hệ thống. Thử trang web dự phòng nếu có.

## Không thấy lời nhắc

Cho phép Luotopia gửi thông báo. Trên Android bật kênh tương ứng và quyền báo thức chính xác để nhắc đúng giờ. Kiểm tra đã đặt nhắc và sự kiện chưa qua. Chế độ tiết kiệm pin có thể hạn chế chạy nền.

## AI báo lỗi

Trong **Cài đặt → Cài đặt AI**, kiểm tra địa chỉ API, khóa, tên mô hình, thử kết nối rồi lưu. Kiểm tra định dạng API nếu dùng nhà cung cấp tùy chỉnh. Đăng nhập Luotopia không ảnh hưởng kết nối này.

Cấp quyền micrô để nhập giọng nói. Tải mô hình Whisper qua **AI → Đọc thành tiếng** trước khi dùng ngoại tuyến. OpenAI và DashScope thời gian thực cần khóa API, có thể dùng khóa của nhà cung cấp tương thích.

## Chưa rõ kết quả thanh toán qua AI

Chờ khoảng một phút để đối chiếu với trường. Nếu cổng đã đóng nhưng chưa xác minh đơn `{orderNo}`, kiểm tra đơn và số dư ở **Trường → Điện nước** hoặc **Trường → Mạng trường → Thanh toán mạng**. Nếu thoát trước khi trả tiền, đơn vẫn chưa thanh toán và không được nhắc lại. Khi cần hãy tạo yêu cầu mới.

> [!WARNING]
> Không thanh toán lại trước khi biết kết quả để tránh bị trừ tiền hai lần.

## Không thấy lịch sử trả phí, khám bệnh hoặc hóa đơn

Kéo xuống trong **Cài đặt → Cập nhật nóng** để lấy tập lệnh phân tích dịch vụ y tế. Kiểm tra đăng nhập WHU.

## Thiếu dữ liệu khi đổi máy

Thời khóa biểu, điểm và lịch lưu trên máy. Xuất Luotopia JSON từ máy cũ và nhập tệp thời khóa biểu vào máy mới. Nhập lại điểm. Lịch chưa có bản sao đám mây đáng tin cậy. Dùng cùng tài khoản Luotopia để vào diễn đàn.

## Mật khẩu được gửi đi đâu

| Dịch vụ | Xử lý |
|---|---|
| WHU | Phiên lưu trên máy. Máy chủ Luotopia không giữ mật khẩu WHU |
| Luotopia | Chỉ gửi mật khẩu tới API đăng nhập |
| AI | Chỉ gửi khóa tới nhà cung cấp đã chọn |

Hai tài khoản độc lập.

## Không vào được diễn đàn hoặc không thể đánh giá môn học

Đăng nhập Luotopia và bật diễn đàn mặc định ẩn trong **Cài đặt → Chung → Thanh điều hướng**. Đánh giá cần [xác minh đã học môn](/vi/docs/user/scores/). Nếu từng đổi máy chủ trong tùy chọn nhà phát triển, kiểm tra khả năng kết nối.

## Tìm mục mượn sách

**Trường → Mượn sách** hiển thị lịch sử và nhắc hạn trả. Để đặt ghế thư viện hãy mở **Đặt chỗ tự học**.

## Trang chủ trống

Kiểm tra [thời khóa biểu](/vi/docs/user/timetable/), [lịch](/vi/docs/user/schedule/), phạm vi giờ và độ trong suốt trong cài đặt trang chủ. Đổi hình nền nếu khó đọc.

## Lỗi kiểm tra cập nhật

Kiểm tra kết nối đến `www.whu.sb`. Chọn **Cài đặt → Giới thiệu → Kiểm tra cập nhật**, trạng thái tải hiện bên phải. Nếu chỉ có bản thử nghiệm, bật nhận bản thử nghiệm trong chế độ nhà phát triển. Dữ liệu lấy từ trang chính thức, độc lập với máy chủ Luotopia. Nếu macOS hoặc Windows chặn, xem yêu cầu chữ ký và bộ xử lý trên [trang tải](/vi/download/).

## Cách dùng TestFlight

Cài TestFlight từ App Store rồi mở lời mời từ trang chính thức. Xem [hướng dẫn iPhone và iPad](/vi/docs/user/testflight/).

## Tập lệnh cứ tải hoặc thiếu trên máy

Cập nhật nóng thay đổi tập lệnh phân tích, không phải APK. Kéo xuống để tải. “Thiếu trên máy · Đám mây vN” nghĩa là chưa lưu trong bộ nhớ đệm. Nếu lỗi, ứng dụng vẫn dùng tập lệnh tích hợp nhưng tính năng mới có thể cần cập nhật.

## Không thấy xe buýt

[Thẻ và biểu tượng xe buýt](/vi/docs/user/campus/#xe-buýt) loại trừ nhau. Khi chỉnh sửa, bật hoặc tắt xem trước giờ đến dưới thời tiết hoặc xe buýt.

## VPN không kết nối được

| Chế độ | Quyền |
|---|---|
| Trong ứng dụng | Chỉ lưu lượng của ứng dụng, không cần quyền bổ sung |
| Toàn hệ thống, thử nghiệm | Toàn bộ lưu lượng thiết bị. Cần quyền theo nền tảng |

Android và iOS yêu cầu xác nhận khi thiết lập, kết nối hoặc trong cài đặt. Windows cần quyền quản trị và wintun.dll cho bộ điều hợp ảo, proxy hệ thống không cần quyền quản trị. macOS chỉ dùng proxy HTTP hệ thống, không có bộ điều hợp ảo và cần mật khẩu máy để đổi proxy.

Hoàn tất SMS hoặc TOTP đúng hạn. Nếu hết phiên, kết nối lại để nhận mã mới. Mật khẩu lưu trong kho bảo mật và chỉ gửi đến máy chủ VPN.
