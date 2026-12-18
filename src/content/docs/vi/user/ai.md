---
title: "AI"
description: "Cấu hình mô hình và hội thoại"
sidebar:
  order: 8
  label: "AI"
---

Thẻ **AI** dùng mô hình và khóa bạn tự cấu hình, không cần đăng nhập Luotopia.

## Cấu hình

Mở **Cài đặt → Cài đặt AI**.

| Mục | Nội dung |
|---|---|
| Nhà cung cấp | Chọn từ danh sách hoặc tùy chỉnh |
| Định dạng API | Chọn theo giao diện của nhà cung cấp tùy chỉnh |
| Địa chỉ API | URL cơ sở |
| Khóa API | Chỉ lưu trên máy, hãy bảo mật |
| Mô hình | Nhập tên hoặc tải danh sách để chọn |
| Chỉ dẫn hệ thống | Tùy chọn, mở rộng phần tham số mô hình |
| Trợ lý, kỹ năng, MCP | Cấu hình trợ lý, bật kỹ năng và thêm dịch vụ MCP |
| Truy cập mạng | Mặc định bật. Tắt sẽ ẩn tìm kiếm và các công cụ trực tuyến. Nội dung web được lưu là dữ liệu không đáng tin trong vùng làm việc, không đưa vào hội thoại |
| Tìm kiếm | tinyfish tích hợp sẵn, bocha, brave và tavily cần khóa riêng |

Chọn **Kiểm tra kết nối** rồi **Lưu cài đặt AI**.

## Hội thoại

Gửi tin nhắn trong **AI**. Tiêu đề hiện ở đầu trang. Bạn có thể tạo, chuyển, đổi tên, ghim và xóa hội thoại. Hội thoại lưu trên máy và khôi phục khi mở lại. Menu trên cùng bên phải có nén ngữ cảnh, tạo ảnh và đọc thành tiếng.

Vùng nhập có chọn mô hình, đính kèm, giọng nói và gửi. Mở rộng bảng phía trên để đổi mức tự động hóa, trợ lý, kỹ năng và MCP cho các yêu cầu sau. Ảnh, tệp và công cụ tùy khả năng mô hình.

Tra cứu điểm hay số dư thường chạy ngay. Đặt chỗ và thêm sự kiện cần xác nhận. Mỗi giao dịch tài chính phải xác nhận riêng. Có thể cần đăng nhập hoặc xác minh thủ công. Từ thẻ kết quả bạn có thể mở dịch vụ tương ứng.

## Hỗ trợ thanh toán

Yêu cầu AI tra cứu khoản nợ điện nước hay mạng và tạo đơn.

1. Chọn kênh thanh toán trên thẻ xác nhận trong hội thoại.
2. Điện nước mở cổng WHU Anxin Pay, mạng mở Alipay, WeChat Pay hoặc UnionPay.
3. Bạn tự hoàn tất tại cổng. AI không tự trừ tiền.

> [!IMPORTANT]
> Khi có giao dịch tài chính trong nhóm, ứng dụng yêu cầu xem và xác nhận riêng từng giao dịch.

Thoát cổng khi chưa trả sẽ để đơn ở trạng thái chưa thanh toán và không nhắc lại. Muốn trả, hãy tạo yêu cầu mới. Sau khi quay về, đối chiếu với trường có thể mất đến một phút. Nếu cổng đã đóng nhưng chưa xác minh, hãy kiểm tra đơn `{orderNo}` và số dư trước. **Không thanh toán lại.** Xem [Câu hỏi thường gặp](/vi/docs/user/faq/).

## Giọng nói và đọc thành tiếng

Mở menu trên cùng bên phải của **AI → Đọc thành tiếng**.

- Nhận dạng giọng nói gồm speech_to_text của hệ thống, stts, Whisper ngoại tuyến (cần tải mô hình), OpenAI hoặc DashScope thời gian thực. DashScope cần khóa, nếu để trống có thể dùng lại khóa nhà cung cấp tương thích.
- Đọc bằng giọng trực tuyến Edge hoặc giọng hệ thống stts.
- Cấp quyền micrô trong cài đặt hệ thống để nhập giọng nói.

## Khắc phục lỗi

Kiểm tra địa chỉ API, khóa, tên mô hình và kết nối. Điều chỉnh mạng nếu cần. Xem hóa đơn nhà cung cấp để biết mức dùng và phí. Bật hoặc ẩn thẻ tại **Cài đặt → Chung → Thanh điều hướng** độc lập với đăng nhập Luotopia.
