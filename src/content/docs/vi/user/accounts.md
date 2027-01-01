---
title: "Tài khoản"
description: "Tài khoản WHU và Luotopia"
sidebar:
  order: 3
  label: "Tài khoản"
---

Hai tài khoản độc lập và đều nằm ở đầu trang **Cài đặt**.

| | WHU | Luotopia |
|---|---|---|
| Mục đích | Thời khóa biểu, điểm, tiến độ học, đặt chỗ tự học và sân thể thao, thẻ E, thư, tin nhắn, bệnh viện | Diễn đàn, đánh giá môn học, phiên và bảo mật |
| Đăng nhập | Tài khoản WHU hoặc khi dịch vụ yêu cầu | Tài khoản Luotopia (hiện “Chưa đăng nhập”) |
| Gửi đến máy chủ Luotopia | Không gửi mật khẩu hoặc cookie học vụ | Đăng nhập và API đám mây |

## Tài khoản WHU

Vào **Cài đặt → Tài khoản WHU** và làm theo hướng dẫn để đăng nhập hoặc liên kết. Sau đó bạn có thể xem khoa, ngành, lớp, liên kết lại hoặc đăng xuất.

Phiên và thông tin đăng nhập lưu trên thiết bị. Thẻ E và Smart Luojia dùng phiên này để mở trang nội bộ. Nếu chưa đăng nhập, bạn không thể nhập lịch học, xem điểm hay đặt chỗ tự học.

## Tài khoản Luotopia

Mở **Cài đặt → Tài khoản Luotopia**. Đăng nhập bằng tên hoặc email và mật khẩu. Khi đăng ký, tên cần ít nhất 3 ký tự và mật khẩu ít nhất 6 ký tự. Email là tùy chọn, miền hợp lệ tùy cấu hình máy chủ, thường là `@whu.edu.cn`. Nếu được yêu cầu, hoàn tất CAPTCHA, xác thực hai bước hoặc dùng mã khóa.

Sau khi đăng nhập, bạn có thể quản lý hồ sơ, phiên (kể cả đăng xuất thiết bị khác), bảo mật, thông tin API và đăng xuất.

### API dữ liệu mở

1. Đăng nhập Luotopia. Mọi tài khoản đều có thể xin quyền đọc. Để sửa “Hôm nay ăn gì”, hãy liên kết danh tính WHU trong tài khoản Luotopia trước.
2. Mở **Cài đặt → Tài khoản Luotopia → Thông tin xác thực API** hoặc [đi thẳng đến trang quản lý](https://luotopia.whu.sb/settings/luotopia-auth/api-credentials). Chọn tập dữ liệu và quyền rồi tạo thông tin xác thực. Chỉ đăng ký và quản lý trong ứng dụng.
3. Lưu API Key và Secret chỉ hiện một lần. Gửi lần lượt qua `X-Api-Key` và `X-Api-Secret`. Đổi khóa hoặc thu hồi tại đây có hiệu lực ngay.

[Nền tảng dữ liệu mở](/vi/open-data/) có danh mục, giải thích quyền và mẫu yêu cầu. Gọi `GET https://data.whu.sb/v1/me` bằng khóa của bạn để xem quyền, trạng thái liên kết, hạn mức và mức sử dụng.

### Tài khoản khác

**Cài đặt → Tài khoản khác** hiển thị trạng thái đăng nhập của email trường, VPN, Zhiyin, Mango, Ham, Xiji, CS Yiban, Lepao, Chaoxing, đăng ký bổ sung xe điện và các dịch vụ khác. Thông tin đăng nhập của từng dịch vụ được lưu riêng biệt trên thiết bị của bạn.

| Dịch vụ | Mục đích |
|---|---|
| Coremail | Email trường |
| aTrust | VPN |
| Zhiyin / Mango | Thuê xe đạp điện |
| Ham | Đăng nhập mạng xã hội Luotopia |
| Chaoxing | Môn học, điểm danh, video |
| Lepao | Chạy bộ |
| Xiji / CS Yiban | Thực hành / xét khen thưởng |

Thông tin lưu riêng, đăng nhập khi cần và trạng thái hiển thị tập trung.

## Khi nào cần cả hai tài khoản

Thông thường chỉ cần WHU. Để đánh giá môn học, hãy đăng nhập Luotopia. Máy chủ dùng vé đăng nhập một lần của WHU để kiểm tra việc học môn đó, không tải cookie học vụ lên. Xem [Kết quả học tập](/vi/docs/user/scores/) và [Đánh giá](/vi/docs/user/campus/#môn-học-và-đánh-giá).
