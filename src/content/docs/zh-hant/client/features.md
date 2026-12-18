---
title: 功能模組地圖
description: 已實現與開發中能力一覽（對照 app/README）
sidebar:
  order: 14
  label: 功能模組
---

以儲存庫 `app/README.md` 為準；下表方便導覽。

## 已可用（用戶端）

| 能力 | 大致位置 |
|------|----------|
| 課表（教務 / WakeUp / 編輯） | `pages/campus/sub_apps/timetable`、首頁網格 |
| 成績 | `sub_apps/score` |
| 學業狀態 | `sub_apps/study_status` |
| 空閒教室 | `sub_apps/empty_classroom` |
| 座位預約 | `sub_apps/seat_reservation` |
| 運動場館 | `sub_apps/sports_reservation` |
| E 卡 / 付款碼 | `luojia_ecard`、`ecard_paycode` |
| 校園巴士 | `campus_bus` + `sub_apps/bus`；校園頁卡片 vs 網格見 `campus_page` |
| 校醫院報告 | `sub_apps/medical_service` + 熱更新 medical 解析指令碼 |
| 校園網 / 網費 | `sub_apps/school_net` |
| 取水碼 | `sub_apps/water_control` |
| 水電費 | `sub_apps/water_electric_fee` |
| 電子信箱 / 訊息 | `sub_apps/email`、`messages` |
| 智慧珞珈 | `sub_apps/zhihui_luojia` |
| 校曆 | `sub_apps/calendar` |
| 校園地圖 | `sub_apps/campus_map`（矢量/衛星底圖、POI、校巴/電單車疊加） |
| 專業資訊 / 培養方案 | `sub_apps/major_info` |
| 圖書借閱 | `sub_apps/library`（OPAC 借閱 + 到期提醒） |
| 超星學習通 | `sub_apps/chaoxing`（課程、簽到、影片） |
| CS 易辦 | `sub_apps/cs_eban`（評獎評優） |
| 希冀平台 | `sub_apps/cg`（實驗/課程平台） |
| 電單車 | `sub_apps/ebike`（知音出行 / 芒果；見電單車分區） |
| 食堂 | `features/dining` + `sub_apps/dining` |
| 天氣 | `features/weather` |
| 清單 / 事項 / 提醒 | `pages/list`、`item_editor`、`item_detail` |
| AI 工作階段 | `pages/ai` + 設定 AI；含實時語音輸入（ASR） |
| AI Agent 代付（水電 / 校園網） | `pages/ai` + `lib/toolkit` + 收銀台 handoff |
| 課程資訊共享 | `features/course_space`（教學班共享 + 可信協作） |
| 社交 / 私信 | `features/social`（關注 / 拉黑 / 私信） |
| 帳戶 / 認證資訊中心 | `features/account_center`（多帳戶適配器聚合） |
| VPN（aTrust） | `sub_apps/vpn`（`flutter_sangfor_atrust`） |
| 桌布 / 主題 | 設定相關 pages |
| 檢查更新（安裝包） | `features/app_update` → 官網 `GET /api/releases/latest` |
| 熱更新（JS 解析指令碼） | `features/hot_update` → 官網 `/hot-update/manifest.json` |
| 雲控（子應用 / 功能開關） | `core/cloud_control` + `core/config/sub_app_config.dart` |

## 進行中 / 佔位

| 能力 | 說明 |
|------|------|
| 論壇 | 伺服器端 `forum` 域已有；用戶端 `features/forum/` 含清單、帖子、通知、個人帖、管理等頁面。預設 **導覽隱藏**，可在導覽設定中開啟 |
| 蹭課 | 無獨立入口；課程資訊共享 / 全校課表能力仍在演進 |

做新校園子應用時：完整閉環（入口、路由、頁面、data、錯誤態），不要只掛空入口。

## 相關

- [校園功能開發](/zh-hant/docs/client/campus/)
- [更新與熱更新](/zh-hant/docs/client/updates/)
- [目錄結構](/zh-hant/docs/client/project-structure/)
- [使用者指南](/zh-hant/docs/user/)
