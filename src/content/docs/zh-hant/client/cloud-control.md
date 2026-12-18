---
title: 雲控（子應用開關與參數下發）
description: core/cloud_control 與 sub_app 開關
sidebar:
  order: 18
  label: 雲控
---

雲控用於「不發版即可開關功能 / 下發參數」。用戶端經 `core/cloud_control/` 拉取設定，按 `role` / `user_id` 定向生效，優先級 **使用者規則 > 角色規則 > flag 預設值**。

`role` 規則可寫裸程式碼（`admin`，即 `permission` 分組）或分組限定形式（`beta:cohort_a`），兩者等價匹配；詳見 伺服器端 · 資料庫設計。

## 程式碼位置

- `lib/core/cloud_control/`：`cloud_control_api.dart`、`cloud_control_controller.dart`、`cloud_control_cache.dart`、`cloud_control_keys.dart`、`cloud_control_models.dart`、`cloud_control_defaults.dart`、`cloud_control_platform.dart`、`cloud_control_providers.dart`（見 `core/cloud_control/README.md`）
- `lib/core/config/sub_app_config.dart`：子應用開關（`subapp.*`）與能力 key，經 `subAppConfigProvider` 消費
- 管理台：`features/admin/presentation/cloud_control/`

## 開關形態

| key 形態 | 含義 |
|----------|------|
| `subapp.*` | 校園子應用入口開關（如 `subapp.bus`、`subapp.dining`、`subapp.ebike`、`subapp.courseSharing`） |
| 能力 key | 功能開關與參數（如 `courseSharing.*`） |
| `developer.channel` | 穩定版開發者工具通道。預設關閉，由控制台按角色規則或使用者規則授予——給測試者開偵錯面板不再需要把人提升為管理員 |

預設值由伺服器端雲控下發（見 伺服器端 · 雲控）；用戶端在伺服器端不可達時回落到本機預設（`_defaults.dart`）。

## 消費方式

- 子應用入口用 `subAppEnabledProvider(<id>)` 判斷是否展示（`SubAppIds.*`）。
- 部分能力在 ohos 上另有 `*Safe` 標記（見 [多端適配](/zh-hant/docs/client/multi-platform/)）。

## 相關

- [功能模組](/zh-hant/docs/client/features/)
- [校園功能](/zh-hant/docs/client/campus/)
- 伺服器端 · 雲控
