---
title: "Xác thực và tài khoản"
description: "JWT Luotopia, phiên WHU và máy chủ phát triển"
sidebar:
  order: 8
  label: "Xác thực và tài khoản"
---

Hai hệ thống độc lập. Không dùng lẫn thông tin xác thực.

| | WHU | Luotopia |
|---|---|---|
| Mã | `features/whu_auth/` | `features/luotopia_auth/` |
| Mục đích | Lịch học, điểm, ghế, sân, thẻ E | Cộng đồng và đánh giá |
| Lưu trữ | Phiên và cookie cục bộ | access + refresh token |
| API Luotopia | Không | Bearer |

[Hướng dẫn sử dụng](/vi/docs/user/)

## JWT Luotopia

1. Đăng nhập và đăng ký — `LuotopiaAuthRepository` → identity.
2. Lưu mã trong kho bảo mật (`core/security`).
3. `api_providers.dart` thêm `Authorization: Bearer …`.
4. Khi gặp 401 gọi `refreshSession`, thành công thì thử lại, thất bại thì xóa phiên.

`/api/v1/*` mặc định cần đăng nhập, ngoại lệ do máy chủ quy định.

## Base URL

| Tham số | URL |
|---|---|
| `AppConfig.apiBaseUrl` | `https://luotopia-api-prod.tsinbei.cn`, ghi đè khi biên dịch qua `LUOTOPIA_API_URL` |
| `customServerUrl` | Giả lập `http://10.0.2.2:6262`, máy thật `http://<LAN-IP>:6262` |
| `AppConfig.siteBaseUrl` | `https://www.whu.sb` (cập nhật, tập lệnh, pháp lý và liên kết) |

**Cài đặt → Nhà phát triển** mặc định bật ở debug/profile, bản ổn định cần `developer.channel`. `customServerUrl` chỉ đổi máy chủ API, giữ nguyên địa chỉ trang chính thức.

## Bảo mật Luotopia

`features/luotopia_auth/` quản lý mã khóa (đăng nhập không mật khẩu, yếu tố thứ hai, xác minh bổ sung), TOTP, mã khôi phục MFA, đăng xuất thiết bị khác, cấp và quản lý API Key và Secret, liên kết và hủy liên kết Ham OAuth2.

## WHU

`whu_auth` hỗ trợ đăng nhập và cài đặt, CAS gốc, TOTP, thiết bị tin cậy, học vụ datarepo và chuyển viện tự phí zyfzzd. Có thể làm mới phiên sau thời gian dài chạy nền. Với cookie và tiêu đề dùng `AppWebViewPage`. [Chi tiết](/vi/docs/client/campus-whu-auth/)

> [!IMPORTANT]
> Không đưa cookie WHU vào nội dung hoặc tiêu đề REST Luotopia để máy chủ truy vấn thay.

[API](/vi/docs/client/api-integration/) · [Trường](/vi/docs/client/campus/) · [Di chuyển HMAC và thư mục](/vi/docs/client/removed-and-migrated/)
