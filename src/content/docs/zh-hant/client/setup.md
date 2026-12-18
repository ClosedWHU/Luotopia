---
title: 環境搭建
description: Flutter 安裝、執行與後端聯調
sidebar:
  order: 1
  label: 環境搭建
---

## 前置

- Flutter 3.x / Dart 3.x
- VS Code 或 Android Studio
- 模擬器或真機

## 安裝與執行

> [!IMPORTANT]
> `lib/core/l10n/arb` 是指向 `ClosedWHU/Luotopia-i18n` 的 git submodule。fresh clone 需 `git clone --recurse-submodules`，或 clone 後執行 `git submodule update --init`，否則 l10n 生成缺 arb 檔案。

```bash
cd app
flutter pub get
flutter run
```

### Android Release 建置

```bash
# Windows：預設僅 arm64（覆蓋絕大多數真機）
build-release.bat
# 全 ABI：build-release.bat all
```

指令碼啟用 `--obfuscate` 與 split debug info。Cargo/fjs 快取目錄見 `.gitignore` 中的 `.cargo-target`（避免 `flutter clean` 清掉數十分鐘編譯快取）。

iOS / 桌面發佈指令碼見 `app/build-ios*.sh`、Windows MSIX 設定（`pubspec` `msix_config`），以儲存庫指令碼為準。

### HarmonyOS NEXT 建置

使用 OH Flutter 3.35（非官方 SDK，版本約束見 `pubspec.yaml` 注釋）。建置入口為 `tool/ohos/build.ps1` / `tool/ohos/env.ps1`，詳見 `tool/ohos/BUILD.md`。

## 聯調後端

1. 啟動伺服器端（伺服器端環境搭建），端口樣例 **6262**。
2. App：debug/profile 建置下 **開發者模式** 預設開啟；穩定版需雲控 `developer.channel` 授予。
3. **開發者設定** 填自訂伺服器（Auth 與業務 API 共用）：
   - 模擬器：`http://10.0.2.2:6262`
   - 真機：`http://<電腦區域網路IP>:6262`
4. 可選：掃描區域網路探測 `:6262/health`。

預設 Auth 與 OpenAPI 端口可能不一致。聯調時請用自訂 URL 將兩者**統一**。

官網（檢查更新 / 熱更新 / 友情連結）不走該自訂伺服器，仍存取 `https://www.whu.sb`。

## OpenAPI 用戶端

生成物在 `lib/core/api_client`（`dart-dio` + built_value 模板）。在 `app/` 下執行一條命令即可端到端重生成：

```powershell
pwsh tool/generate_openapi_client.ps1
```

它會依次執行：

1. `go run scripts/export_openapi.go`，從後端匯出 `server/openapi.json`；
2. 用 openapi-generator 重生成 `lib/core/api_client`（版本由 `app/openapitools.json` 鎖定，目前 7.23.0）；
3. `dart pub get`、`build_runner build`、`dart fix`、`dart format`。

生成檔案勿手改：`lib/` 源碼入庫，`.openapi-generator/`、`build/`、`.dart_tool/`、`doc/`、`test/` 已被忽略。採用前先 `dart analyze`。完整說明見 `server/scripts/README.md` 的「OpenAPI contract」一節。

## 常見問題

| 問題 | 處理 |
|------|------|
| iOS 依賴 | `cd ios && pod install` |
| 連不上後端 | 端口、防火牆、同一區域網路 |
| 401 循環 | 查 refresh 與伺服器時間 / 金鑰 |
| Release 無法檢查更新 | 見 [更新與熱更新](/zh-hant/docs/client/updates/)；多為 prerelease / 官網介面 |

## 相關

- [認證](/zh-hant/docs/client/auth/)
- [API 對接](/zh-hant/docs/client/api-integration/)
- [更新與熱更新](/zh-hant/docs/client/updates/)
- [使用者指南](/zh-hant/docs/user/)
