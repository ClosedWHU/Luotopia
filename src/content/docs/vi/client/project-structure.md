---
title: "Cấu trúc thư mục"
description: "Thư mục gốc app, các lớp app/lib và chiều phụ thuộc"
sidebar:
  order: 3
  label: "Cấu trúc thư mục"
---

Xem quy ước tại `app/lib/README.md`.

## `app/lib/`

```text
app/lib/
├── main.dart
├── app/              # khởi động, tuyến, shell, lắp ráp
├── core/             # hạ tầng
├── features/         # trang, tài khoản, thời tiết
├── shared/           # mô hình và UI chung
└── toolkit/          # AI Agent runtime
```

`toolkit/data/` chứa bộ điều hợp (`payment_checkout_vault.dart`, `water_electric_adapters.dart`, `school_net_adapters.dart`). `toolkit/application/` — định nghĩa công cụ và danh mục, `toolkit/credentials/` — provider xác thực, `toolkit/upstream/` — tích hợp máy chủ (`apple_shortcuts/`).

## `app/`

| Thư mục | Mục đích | Ràng buộc |
|---|---|---|
| `lib/` | Mã ứng dụng | — |
| `test/`, `integration_test/` | Kiểm thử đơn vị, Widget và tích hợp | `test/` không phản chiếu hoàn toàn `lib/`, xem `app/DEVELOPMENT.md` |
| `tool/` | Tập lệnh cục bộ để biên dịch, sinh mã, thiết lập, vá và kiểm tra | `tool/ohos/` HarmonyOS, `tool/luotopia_lints/` lint, `tool/reference/` tệp nhị phân mẫu, `tool/oneoff/` tập lệnh dùng một lần ngoài Git trừ README |
| `scripts/` | CI, gộp và lọc độ bao phủ, dọn runner, vá và chuẩn bị Windows | Trước khi di chuyển cập nhật `app/.github/workflows/pr-ci.yml` và `app-release.yml` (homepage) |
| `packaging/` | Mẫu manifest và đóng gói `winget/`, `scoop/`, `aur/`, `linux/` (deb, AppImage, Flatpak, .desktop) | Mẫu khai báo cửa hàng tách riêng khỏi `tool/`. Tham chiếu — `app-release.yml`, `test/app/aur_packaging_test.dart`, `packaging/aur/render.sh`, `packaging/README.md` |
| `fastlane/` | Apple Match, `apple_build`, `apple_upload`, `apple_distribute`, `apple_status` | Đường dẫn chuẩn cho `bundle exec fastlane <lane>`. `ROOT` trong `fastlane/lib/apple_release.rb` cao hơn hai cấp so với `__dir__`. `fastlane/README.md` |
| `native/` | Rust `key_obfuscator` | Biên dịch từng nền tảng qua `tool/build_key_obfuscator.*` |
| `packages/` | `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_core`, `luotopia_toolkit_virtual_cli` | Phụ thuộc path cục bộ trong `pubspec.yaml` |
| `assets/` | Tài nguyên và cấu hình ngoại tuyến `assets/config/feature_defaults.json` | Kiểm tra cờ ứng dụng con — `tool/check_sub_app_gates.*` + pre-commit |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | Dự án nền tảng | `ohos/README.md` |
| `.github/` | `flutter-ci`, `pr-ci`, `prebuilt-natives-trigger`, `semgrep-reaper` | Quy trình phát hành Apple và máy tính nằm ở kho homepage |
| `.githooks/` | `pre-commit` kiểm tra cờ và chạy `dart fix` + `dart format` cho tệp Dart đã stage | `tool/bootstrap_workspace.*` → `core.hooksPath`. CI kiểm tra lại |
| `docs/` | relay, ma trận tiện ích | Riêng với trang tài liệu `../docs` |

`lib/core/l10n/arb` — mô-đun con [Luotopia-i18n](https://github.com/ClosedWHU/Luotopia-i18n) (Weblate). Commit thay đổi riêng rồi tạo lại `lib/core/l10n/generated/` qua `tool/flutter_l10n.sh` (`flutter gen-l10n`).

Ở gốc — `pubspec.yaml` (phụ thuộc, `msix_config`), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, `Gemfile` + `.ruby-version` (fastlane / CocoaPods), `.gitmodules`, `.gitattributes` (`* text=auto eol=lf`).

## core/

Chứa chủ đề, l10n, lưu trữ, mạng, cấu hình, thích ứng nền tảng và biểu tượng ngữ nghĩa (`AppIcons`). Để quy tắc lịch học, sự kiện và UI riêng trong tính năng.

## features/

| Thư mục | Chức năng |
|---|---|
| `features/pages/` | home, list, campus, settings, ai, weather |
| `features/luotopia_auth/` | Tài khoản Luotopia |
| `features/whu_auth/` | Xác thực WHU |
| `features/weather/` | Thời tiết trực tiếp từ nhà cung cấp |
| `features/campus_bus/` | Dữ liệu và thẻ xe buýt |
| `features/app_update/` | Kiểm tra phiên bản (Pages Function) |
| `features/hot_update/` | Cập nhật tập lệnh (manifest + Ed25519) |
| `features/forum/`, `course_review/`, `course_space/`, `social/`, `dining/` | Mô-đun độc lập |
| `features/account_center/` | Bộ điều hợp tài khoản và xác thực |
| `features/ecard_paycode/` | Mã thanh toán thẻ E |

Chỉ tạo `presentation`, `domain`, `data` khi cần. Mỗi mục trường có một thư mục `features/pages/campus/sub_apps/<name>/`.

## shared/

Thực thể, giao diện kho, đối tượng giá trị và thành phần dùng chung. Không đặt logic khởi động hay Scaffold toàn trang ở đây.

## Phụ thuộc

```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

`domain` không phụ thuộc `presentation` / `data`. Giảm liên kết giữa tính năng qua `shared/`.

## Định tuyến

Hằng số — `app/lib/app/router/app_route_paths.dart`. Đăng ký riêng trong `campus_*_routes`, `settings_*_routes`.

[Kiến trúc](/vi/docs/client/architecture/) · [Mô-đun](/vi/docs/client/features/)
