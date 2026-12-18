---
title: "Kiến trúc ứng dụng"
description: "Tổ chức theo tính năng, MVVM và Riverpod"
sidebar:
  order: 2
  label: "Kiến trúc ứng dụng"
---

Ứng dụng tổ chức theo tính năng, dùng MVVM gọn nhẹ và Riverpod để quản lý trạng thái.

## Phân lớp

| Lớp | Trách nhiệm |
|---|---|
| `presentation` | Trang, thành phần, ViewModel/Notifier, chỉ điều phối trạng thái UI |
| `domain` | Thực thể, quy tắc và giao diện kho dữ liệu, độc lập với Flutter UI |
| `data` | DTO, Mapper, triển khai kho dữ liệu, nguồn cục bộ và mạng |

`app/` lắp ráp khởi động, định tuyến và Shell. Xem [cấu trúc thư mục](/vi/docs/client/project-structure/).

```mermaid
flowchart TB
  UI[presentation / pages]
  VM[Notifier / ViewModel]
  DOM[domain]
  DATA[data]
  CORE[core]
  UI --> VM
  VM --> DOM
  DATA --> DOM
  VM --> DATA
  UI --> CORE
```

## [Trạng thái](/vi/docs/client/state-management/)

- Cho trang — `Notifier` / `AsyncNotifier`, ưu tiên `autoDispose`.
- Tiêm phụ thuộc — `Provider` / `NotifierProvider`.
- `ref.read` để đọc một lần, `ref.watch` để theo dõi khi dựng giao diện.

## Mạng

- Dio — `core/api/api_providers.dart`, OpenAPI — `core/api_client`.
- Bearer, làm mới khi có 401.
- Tài nguyên tĩnh và Pages Functions — `http` + `AppConfig.siteBaseUrl`.

[API](/vi/docs/client/api-integration/) · [Xác thực](/vi/docs/client/auth/) · [Cập nhật](/vi/docs/client/updates/)

## UI

Material 3 (M3E). Đặt thành phần dùng chung trong `shared` hoặc widgets của tính năng. Thông báo toàn cục — `showAppSnackBar*` / `rootScaffoldMessengerKey`.

[Thành phần](/vi/docs/client/components/) · [Quy ước tính năng](/vi/docs/client/feature-architecture/) · [Mô-đun](/vi/docs/client/features/) · [Trường](/vi/docs/client/campus/) · `app/lib/README.md`
