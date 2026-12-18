---
title: Flutter Feature 架構約定
description: feature-first 版面設定、分層規則與遷移例外
sidebar:
  order: 4
  label: Feature 約定
---

約定源自內部架構規範化計劃 Phase 0/1（該計劃不隨站發佈）。

## 目標版面設定

```text
lib/
  app/                 # 路由、殼
  core/                # api 用戶端、config、l10n、theme…
  features/
    <feature_name>/
      data/            # Repository、DTO 映射、本機儲存
      domain/          # 實體、狀態、純邏輯（無 Dio/OpenAPI/Widget）
      presentation/    # pages、widgets、providers
  shared/              # 跨 feature UI/工具
  toolkit/             # AI Agent 工具執行階段
    application/       # 工具 / catalog 定義、runtime
    credentials/       # 認證資訊 provider
    data/              # 工具適配器（adapters）
    upstream/          # 上游宿主集成（apple_shortcuts）
```

## 規則

1. **業務程式碼進 `features/<name>`**，不要把可復用邏輯只放在 `features/pages/...` 的 page 檔案里。
2. **`presentation` 禁止**直接寫 API 路徑字串；統一走 `data/*_repository.dart`。
3. **`domain` 禁止** import `package:dio`、`package:openapi`、Flutter widget。
4. 網路：
   - 未登入 / Auth：`luotopiaBaseDioProvider`（`core/api/luotopia_http.dart`）
   - 業務：`dioProvider` / OpenAPI（`core/api/api_providers.dart`）
   - 官網（更新 / 熱更新 / 法律 / 友情連結）：`package:http` + `AppConfig.siteBaseUrl`
5. 雙 origin：業務 `apiBaseUrl`（可被 `customServerUrl` 覆蓋）與官網 `siteBaseUrl` **分開**。
6. Page 檔案建議 **&lt; 400 行**；超出則拆 widget / notifier。
7. SnackBar 優先 `showAppSnackBar*`（root messenger），見 [UI 與元件](/zh-hant/docs/client/components/)。
8. toolkit 邊界：`toolkit/data` 適配器可復用 features 的 data / domain 能力；features 頁面經 `toolkit/application` 的 providers / runtime 接入，收銀台 handoff 透過 `toolkit/data/payment_checkout_vault.dart` 交接，其餘情況不依賴適配器內部實現。儲存庫級 `packages/`（`luotopia_toolkit_core`、`luotopia_agent_harness` 等本機包）承載與 Flutter 解耦的 Agent / 工具核心邏輯。

## 遷移狀態（相對規範化計劃）

| 項 | 狀態 |
|------|------|
| `features/forum` | 已獨立 feature |
| `features/course_review` | 已獨立 feature |
| `features/course_space` | 已獨立 feature（課程資訊共享） |
| `features/social` | 已獨立 feature（關注 / 拉黑 / 私信） |
| `features/account_center` | 已獨立 feature（帳戶 / 認證資訊中心） |
| `features/dining` | 已獨立 feature；校園頁入口為 `sub_apps/dining` 薄殼 |
| `features/app_update` / `hot_update` | 已獨立 |
| `features/pages/ai` | 仍在 `pages/ai`（可後續升格） |
| `features/weather` | 已有獨立 feature；校園頁卡片復用 |
| 校園 `sub_apps/*` | 主路徑；見 [子應用目錄](/zh-hant/docs/client/campus-sub-apps/) |
| `toolkit/` | AI Agent 工具執行階段；application / credentials / data 三層 |
| `packages/` | 本機包：`luotopia_toolkit_core`、`luotopia_agent_harness`、`luotopia_agent_tool_runtime`、`luotopia_course_api`、`luotopia_flutter_bridge`、`luotopia_toolkit_virtual_cli` |

遷移時用 **export 轉發** 保持 import 穩定，避免一次全倉 rename。

## 伺服器端協同模組檢查表

- [x] 統一 `apiBaseUrl`
- [x] Auth Dio 與業務 Dio 分離（防循環依賴）
- [x] Forum / CourseReview feature 遷出
- [x] Auth domain models 與 data 分離
- [x] 官網更新 / 熱更新不走業務 Dio
- [ ] OpenAPI 按 tag 生成裁剪
- [ ] 資料 / 頭圖等剩餘接入

## 新增 feature 模板

```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # 可選
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
