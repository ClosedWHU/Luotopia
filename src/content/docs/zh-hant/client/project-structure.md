---
title: 目錄結構
description: app/ 頂層目錄職責、app/lib 分層與依賴方向
sidebar:
  order: 3
  label: 目錄結構
---

儲存庫路徑：`app/lib/`。約定見 `app/lib/README.md`。

## 頂層

```text
app/lib/
├── main.dart
├── app/              # 啟動、路由、Shell、裝配
├── core/             # 與業務無關的基礎設施
├── features/         # 按功能切分（頁面 / 帳戶 / 天氣…）
├── shared/           # 跨 feature 的領域模型與通用 UI
└── toolkit/          # AI Agent 工具執行階段（application / credentials / data / upstream）
```

`toolkit/data/` 存放工具適配器（如 `payment_checkout_vault.dart`、`water_electric_adapters.dart`、`school_net_adapters.dart`），`toolkit/application/` 為工具與 catalog 定義，`toolkit/credentials/` 為認證資訊 provider，`toolkit/upstream/` 為上游宿主集成（如 `apple_shortcuts/`）。

儲存庫級目錄（`lib/` 之外的 `app/` 頂層）見下一節。

## app/ 頂層目錄

| 目錄 | 職責 | 路徑約束 |
|------|------|----------|
| `lib/` | 應用程式碼，分層見下 | — |
| `test/`、`integration_test/` | 單元 / Widget 測試、集成測試 | `test/` 與 `lib/` **不是機械鏡像**，查找規則見 `app/DEVELOPMENT.md`「測試版面設定」 |
| `tool/` | 開發者**本機**執行的建置、程式碼生成、環境引導、補丁與提交前校驗指令碼 | `tool/ohos/` 鴻蒙建置、`tool/luotopia_lints/` 自訂 lint、`tool/reference/` 二進制參考資料、`tool/oneoff/` 一次性指令碼（除 README 外已 gitignore） |
| `scripts/` | **CI 直接呼叫**的指令碼：覆蓋率合併過濾、Runner 空間清理、Windows 建置前置補丁與暫存 | 被 `app/.github/workflows/pr-ci.yml` 與 homepage 倉的 `app-release.yml` 按路徑引用，移動前必須先同步改工作流 |
| `packaging/` | 桌面端**分發產物**：`winget/`、`scoop/`、`aur/`、`linux/`（deb / AppImage / Flatpak / .desktop）清單模板與打包指令碼 | 主體是發佈到各商店的宣告式模板（資料，不是指令碼），因此不併入 `tool/`；被 `app-release.yml`、`test/app/aur_packaging_test.dart`、`packaging/aur/render.sh` 按路徑引用。詳見 `packaging/README.md` |
| `fastlane/` | Apple 發佈流水線：Match 簽名與 `apple_build` / `apple_upload` / `apple_distribute` / `apple_status` | 目錄名是 fastlane 的**約定位置**，CI 以 `bundle exec fastlane <lane>`（不帶 Fastfile 路徑）呼叫；`fastlane/lib/apple_release.rb` 的 `ROOT` 由 `__dir__` 上溯兩級得到。詳見 `fastlane/README.md` |
| `native/` | Rust 原生元件（`key_obfuscator`） | 由 `tool/build_key_obfuscator.*` 編譯為各平台預編譯產物 |
| `packages/` | 本機 Dart 包：`luotopia_agent_harness`、`luotopia_agent_tool_runtime`、`luotopia_course_api`、`luotopia_flutter_bridge`、`luotopia_toolkit_core`、`luotopia_toolkit_virtual_cli` | 由 `pubspec.yaml` 以 path 依賴引入 |
| `assets/` | 執行階段資源，含 `assets/config/feature_defaults.json`（雲控離線預設值） | `tool/check_sub_app_gates.*` 與提交前鈎子校驗子應用開關預設值 |
| `android/`、`ios/`、`macos/`、`windows/`、`linux/`、`ohos/` | 各平台工程 | `ohos/` 另見 `ohos/README.md` |
| `.github/` | 本儲存庫工作流：`flutter-ci`、`pr-ci`、`prebuilt-natives-trigger`、`semgrep-reaper` | 發佈工作流（含 Apple 與桌面打包）在 homepage 儲存庫 |
| `.githooks/` | 儲存庫內 git hooks：`pre-commit` 跑子應用開關校驗並對暫存的 Dart 檔案執行 `dart fix` + `dart format` | 由 `tool/bootstrap_workspace.*` 透過 `core.hooksPath` 掛載；CI 重跑同樣檢查 |
| `docs/` | 儲存庫內專項說明（relay、widget 平台矩陣等） | 與文件站 `../docs` 不是一回事 |

`lib/core/l10n/arb` 是獨立子模組（[Luotopia-i18n](https://github.com/ClosedWHU/Luotopia-i18n)，Weblate 維護）：新增文案改子模組並單獨提交，再跑 `tool/flutter_l10n.sh`（即 `flutter gen-l10n`）重新生成 `lib/core/l10n/generated/`。

根級設定：`pubspec.yaml`（依賴與 `msix_config`）、`l10n.yaml`、`analysis_options.yaml`、`cargokit_options.yaml`、`Gemfile` + `.ruby-version`（fastlane / CocoaPods）、`.gitmodules`、`.gitattributes`（`* text=auto eol=lf`）。

## core/

適合：主題、l10n、儲存、網路、設定、平台適配、圖示語義（如 `AppIcons`）。

不適合：具體「課表 / 事項」業務規則、某一頁的私有 UI。

## features/

| 區域 | 說明 |
|------|------|
| `features/pages/` | 完整頁面：home、list、campus、settings、ai、weather… |
| `features/luotopia_auth/` | 珞家帳戶 |
| `features/whu_auth/` | 武大教務認證 |
| `features/weather/` | 天氣（直連第三方） |
| `features/campus_bus/` | 校巴資料與預覽卡片 |
| `features/app_update/` | 安裝包版本檢查（官網 Pages Function） |
| `features/hot_update/` | 解析指令碼熱更新（manifest + Ed25519） |
| `features/forum/`、`course_review/`、`course_space/`、`social/`、`dining/` 等 | 其他獨立領域能力 |
| `features/account_center/` | 帳戶 / 認證資訊中心（多帳戶適配器聚合） |
| `features/ecard_paycode/` | 珞珈 E 卡付款碼 |

頁面內部可按需有 `presentation` / `domain` / `data`，**不為佔位強行建空目錄**。

校園子應用：`features/pages/campus/sub_apps/<子應用>/`，與校園頁入口一一對應。

## shared/

跨模組實體、倉儲介面、值對象、可復用業務元件。
不承載啟動邏輯，不提供整頁 Scaffold 腳手架。

## 依賴方向

```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

- `domain` 禁止依賴 `presentation` / `data`
- feature 之間避免深耦合；復用優先進 `shared/`

## 路由

路徑常量：`app/lib/app/router/app_route_paths.dart`
校園子路由、設定子路由分檔案註冊（`campus_*_routes`、`settings_*_routes`）。

## 相關

- [架構總覽](/zh-hant/docs/client/architecture/)
- [功能模組](/zh-hant/docs/client/features/)
