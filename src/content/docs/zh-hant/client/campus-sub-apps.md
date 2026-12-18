---
title: 校園子應用目錄
description: sub_apps 版面設定、共享邊界與目前清單
sidebar:
  order: 12
  label: 子應用目錄
---

校園頁主入口與具體子應用分開。路徑均相對於 `app/lib/`。

## 檔案安排

- `features/pages/campus/presentation/pages/campus_page.dart`：天氣 / 校巴預覽 + 九宮格
- `features/pages/campus/sub_apps/`：各實際子應用
- `features/campus_bus/`：校巴資料與卡片（**不在** `sub_apps` 內，但被校園頁引用）
- `features/pages/campus/README.md`：目錄規則說明

`sub_apps/` 的一級目錄必須對應一個實際子應用。輔助流程放進所屬子應用內部。

## 目前 `sub_apps/` 清單（以儲存庫為準）

| 目錄 | 能力 |
|------|------|
| `timetable/` | 課程表（含 `course_import/`） |
| `score/` | 成績 / 成績單 |
| `study_status/` | 學業狀態 |
| `empty_classroom/` | 空閒教室 |
| `seat_reservation/` | 圖書館座位預約 |
| `sports_reservation/` | 運動場館 |
| `lepao/` | 樂跑（步道樂跑：歷史記錄、軌跡、上傳） |
| `luojia_ecard/` | 珞珈 E 卡 WebView |
| `water_control/` | 取水碼 |
| `school_net/` | 校園網 |
| `medical_service/` | 校醫院報告（解析指令碼可熱更新） |
| `calendar/` | 校曆 |
| `email/` | 校內電子信箱 |
| `messages/` | 訊息 |
| `bus/` | 校園巴士完整頁 |
| `zhihui_luojia/` | 智慧珞珈 WebView |
| `library/` | 圖書借閱（OPAC 借閱 / 到期提醒） |
| `vpn/` | aTrust VPN（`flutter_sangfor_atrust`；`flutter_sangfor` 僅應用內 HTTP 代理） |
| `water_electric_fee/` | 水電費繳納 |
| `campus_map/` | 校園地圖 |
| `major_info/` | 專業資訊 / 培養方案 |
| `dining/` | 食堂（薄殼，領域與資料在 `features/dining/`） |
| `chaoxing/` | 超星學習通（課程、簽到、影片） |
| `cs_eban/` | CS 易辦（評獎評優） |
| `cg/` | 希冀平台（實驗 / 課程平台） |
| `ebike/` | 電單車（知音出行 / 芒果） |

網格入口 ID 與顯示順序以 `campus_page.dart` 的 `gridApps` 與使用者版面設定偏好為準。

子應用內部按需分層：

- `presentation/`：頁面、元件、ViewModel
- `domain/`：業務模型、用例、倉儲介面
- `data/`：服務、適配器、資料源、倉儲實現

不為佔位創建空目錄。暫時只有頁面時，可只保留 `presentation/`。

## 共享能力（不要塞進某個 sub_app）

- `features/whu_auth/`、`features/luotopia_auth/`
- `features/hot_update/`（解析指令碼）
- `features/components/wallpaper/`
- `shared/presentation/widgets/app_web_view_page.dart`
- `shared/domain/`、`shared/data/` 日程 / 課程等實體

子應用可依賴共享能力；共享能力不要反向依賴具體子應用。

## 舊路徑遷移表

| 舊路徑 | 新路徑 |
| --- | --- |
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## 新增子應用

1. 在 `sub_apps/<name>/` 建目錄並實現閉環
2. 在 `campus_page.dart` 的 `gridApps` 增加入口
3. 路由：`app_route_paths.dart` + `campus_*_routes`
4. 若需熱更新解析：同步 `ParserNames` + 官網 manifest（見 [更新與熱更新](/zh-hant/docs/client/updates/)）

路由 path 字串變更需兼容深鏈；頁面類 import 隨目錄移動。

## 相關

- [校園功能](/zh-hant/docs/client/campus/)
- [功能模組](/zh-hant/docs/client/features/)
