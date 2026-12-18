---
title: "Kiến trúc tính năng Flutter"
description: "Bố cục theo tính năng, phân lớp và ngoại lệ di chuyển"
sidebar:
  order: 4
  label: "Quy ước tính năng"
---

Quy ước dựa trên giai đoạn 0 và 1 của kế hoạch chuẩn hóa nội bộ.

## Bố cục mục tiêu

```text
lib/
  app/                 # tuyến, shell
  core/                # API, config, l10n, theme
  features/
    <feature_name>/
      data/            # Repository, DTO, lưu trữ
      domain/          # thực thể, trạng thái, logic thuần
      presentation/    # pages, widgets, providers
  shared/              # UI và tiện ích chung
  toolkit/             # AI Agent
    application/       # tools, catalog, runtime
    credentials/       # providers
    data/              # adapters
    upstream/          # apple_shortcuts
```

## Quy tắc

1. Đặt mã nghiệp vụ trong `features/<name>`. Không giữ logic tái sử dụng chỉ trong `features/pages/...`.
2. `presentation` gọi `data/*_repository.dart` thay vì ghi trực tiếp đường dẫn API.
3. `domain` không nhập `package:dio`, `package:openapi`, Flutter Widget.
4. Trước đăng nhập và với Auth dùng `luotopiaBaseDioProvider` (`core/api/luotopia_http.dart`), với API nghiệp vụ — `dioProvider` / OpenAPI (`core/api/api_providers.dart`), với cập nhật, tập lệnh, pháp lý và liên kết — `package:http` + `AppConfig.siteBaseUrl`.
5. Tách riêng `apiBaseUrl` (ghi đè qua `customServerUrl`) và `siteBaseUrl`.
6. Nên giữ tệp trang dưới 400 dòng. Tách widget hoặc notifier khi dài hơn.
7. Dùng [`showAppSnackBar*`](/vi/docs/client/components/) (root messenger).
8. Bộ điều hợp `toolkit/data` có thể dùng lại data và domain của tính năng. Trang kết nối qua provider và runtime trong `toolkit/application`. Bàn giao cho cổng thanh toán qua `toolkit/data/payment_checkout_vault.dart`. Không phụ thuộc chi tiết khác của bộ điều hợp. Gói cục bộ trong `packages/` tách lõi tác tử và công cụ khỏi Flutter.

## Di chuyển

| Đường dẫn | Trạng thái |
|---|---|
| `features/forum`, `features/course_review` | Mô-đun độc lập |
| `features/course_space` | Chia sẻ thông tin môn độc lập |
| `features/social` | Theo dõi, chặn, nhắn tin |
| `features/account_center` | Tài khoản và thông tin xác thực |
| `features/dining` | Mô-đun riêng với lớp vỏ `sub_apps/dining` |
| `features/app_update`, `hot_update` | Độc lập |
| `features/pages/ai` | Vẫn trong pages, có thể tách sau |
| `features/weather` | Mô-đun riêng cho thẻ thời tiết của trường |
| `sub_apps/*` | [Danh mục trường](/vi/docs/client/campus-sub-apps/) |
| `toolkit/` | AI Agent runtime, application / credentials / data |
| `packages/` | `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_virtual_cli` |

Khi di chuyển, dùng export chuyển tiếp để giữ import ổn định, tránh đổi tên hàng loạt.

## Phối hợp với máy chủ

- [x] Thống nhất `apiBaseUrl`
- [x] Tách Dio cho Auth và API để tránh vòng phụ thuộc
- [x] Đã tách Forum / CourseReview
- [x] Tách mô hình Auth domain khỏi data
- [x] Cập nhật từ trang chính thức không qua Dio nghiệp vụ
- [ ] Sinh OpenAPI theo thẻ
- [ ] Tích hợp hồ sơ và ảnh bìa còn lại

## Mẫu

```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # tùy chọn
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
