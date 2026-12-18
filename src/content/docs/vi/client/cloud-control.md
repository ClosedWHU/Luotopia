---
title: "Cấu hình từ xa"
description: "Cờ ứng dụng con và tham số tính năng"
sidebar:
  order: 18
  label: "Cấu hình từ xa"
---

`core/cloud_control/` tải tham số và cờ mà không cần phát hành bản mới. Thứ tự ưu tiên — `user_id` > `role` > giá trị mặc định. Vai trò có thể dùng mã `admin` (nhóm `permission`) hoặc chỉ rõ nhóm `beta:cohort_a`.

## Tệp

- `lib/core/cloud_control/` — `cloud_control_api.dart`, `cloud_control_controller.dart`, `cloud_control_cache.dart`, `cloud_control_keys.dart`, `cloud_control_models.dart`, `cloud_control_defaults.dart`, `cloud_control_platform.dart`, `cloud_control_providers.dart`. Xem `core/cloud_control/README.md`.
- `lib/core/config/sub_app_config.dart` — khóa qua `subAppConfigProvider`.
- Trang quản trị — `features/admin/presentation/cloud_control/`.

## Khóa

| Dạng | Mục đích |
|---|---|
| `subapp.*` | Lối vào ứng dụng con (`subapp.bus`, `subapp.dining`, `subapp.ebike`, `subapp.courseSharing`) |
| `courseSharing.*` | Ví dụ cờ và tham số tính năng |
| `developer.channel` | Gỡ lỗi bản ổn định mặc định tắt. Cấp theo vai trò hoặc người dùng mà không cần nâng người thử nghiệm lên quản trị viên |

Nếu máy chủ không phản hồi, dùng giá trị cục bộ (`_defaults.dart`).

## Sử dụng

`subAppEnabledProvider(<id>)` (`SubAppIds.*`) quyết định hiển thị. Trên ohos kiểm tra thêm [`*Safe`](/vi/docs/client/multi-platform/).

[Mô-đun](/vi/docs/client/features/) · [Trường](/vi/docs/client/campus/)
