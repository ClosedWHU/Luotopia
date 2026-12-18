---
title: 架構總覽
description: feature-first、MVVM、Riverpod
sidebar:
  order: 2
  label: 架構總覽
---

用戶端採用 **feature-first + 輕量 MVVM**，狀態用 **Riverpod**。

## 分層

| 層 | 職責 |
|----|------|
| `presentation` | 頁面、元件、ViewModel/Notifier；只編排 UI 狀態 |
| `domain` | 實體、規則、倉儲介面；不依賴 Flutter UI |
| `data` | DTO、Mapper、倉儲實現；本機 / 網路 |

裝配在 `app/`：啟動、路由、全局 Shell。

## 目錄

見 [目錄結構](/zh-hant/docs/client/project-structure/)。邏輯示意：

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

## 狀態管理

- 頁面級狀態：`Notifier` / `AsyncNotifier`，優先 `autoDispose`
- 依賴注入：`Provider` / `NotifierProvider`
- 讀一次用 `ref.read`；建置期訂閱用 `ref.watch`

詳見 [狀態管理](/zh-hant/docs/client/state-management/)。

## 網路

- Dio：`core/api/api_providers.dart`
- OpenAPI 生成：`core/api_client`
- 認證：Bearer + 401 重新整理
- 官網靜態 / Pages Function：`http` + `AppConfig.siteBaseUrl`

詳見 [API 對接](/zh-hant/docs/client/api-integration/) · [認證](/zh-hant/docs/client/auth/) · [更新與熱更新](/zh-hant/docs/client/updates/)。

## UI

- Material 3（含 M3E 元件）
- 通用元件：`shared` 或 feature 內 widgets
- 全局 SnackBar：`showAppSnackBar*` / `rootScaffoldMessengerKey`

詳見 [UI 與元件](/zh-hant/docs/client/components/)、[Feature 約定](/zh-hant/docs/client/feature-architecture/)。

## 相關

- [功能模組](/zh-hant/docs/client/features/)
- [校園功能](/zh-hant/docs/client/campus/)
- 儲存庫 `app/lib/README.md`
