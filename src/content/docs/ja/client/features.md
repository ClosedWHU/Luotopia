---
title: "機能モジュール一覧"
description: "実装済み・開発中の機能と配置"
sidebar:
  order: 14
  label: "機能一覧"
---

最新の状況は `app/README.md` を確認してください。

## 利用可能な機能

| 機能 | 場所 |
|---|---|
| 時間割（教務、WakeUp、編集） | `pages/campus/sub_apps/timetable` + ホームグリッド |
| 成績 | `sub_apps/score` |
| 履修状況 | `sub_apps/study_status` |
| 空き教室 | `sub_apps/empty_classroom` |
| 座席予約 | `sub_apps/seat_reservation` |
| スポーツ施設 | `sub_apps/sports_reservation` |
| E カード・決済コード | `luojia_ecard`, `ecard_paycode` |
| 学内バス | `campus_bus` + `sub_apps/bus` (カードとグリッド: `campus_page`) |
| 大学病院の報告書 | `sub_apps/medical_service` + 更新可能な medical 解析スクリプト |
| 学内ネットと料金 | `sub_apps/school_net` |
| 給水コード | `sub_apps/water_control` |
| 光熱費 | `sub_apps/water_electric_fee` |
| メール・メッセージ | `sub_apps/email`, `messages` |
| 智慧珞珈 | `sub_apps/zhihui_luojia` |
| 学年暦 | `sub_apps/calendar` |
| 学内地図 | `sub_apps/campus_map` (ベクター・衛星、POI、バス・電動自転車の重ね合わせ) |
| 専攻・履修計画 | `sub_apps/major_info` |
| 図書貸出 | `sub_apps/library` (OPAC 貸出と返却通知) |
| 超星学習通 | `sub_apps/chaoxing` (授業、出席、動画) |
| CS 易办 | `sub_apps/cs_eban` (表彰) |
| 希冀 | `sub_apps/cg` (実習と授業) |
| 電動自転車 | `sub_apps/ebike` (知音、芒果) |
| 食堂 | `features/dining` + `sub_apps/dining` |
| 天気 | `features/weather` |
| 一覧、予定、通知 | `pages/list`, `item_editor`, `item_detail` |
| AI チャット | `pages/ai` + AI 設定、リアルタイム音声入力 (ASR) |
| AI 支払い補助（光熱費、学内ネット） | `pages/ai` + `lib/toolkit` + 決済画面への引き渡し |
| 授業情報共有 | `features/course_space` (クラス共有と共同作業) |
| ソーシャル | `features/social` (フォロー、ブロック、DM) |
| 認証情報センター | `features/account_center` (複数アカウントの統合) |
| VPN (aTrust) | `sub_apps/vpn` (`flutter_sangfor_atrust`) |
| 壁紙とテーマ | 設定画面 |
| アプリ更新 | `features/app_update` → `GET /api/releases/latest` |
| JS の更新 | `features/hot_update` → `/hot-update/manifest.json` |
| リモート設定（アプリ・機能） | `core/cloud_control` + `core/config/sub_app_config.dart` |

## 開発中・仮実装

| 機能 | 状況 |
|---|---|
| 掲示板 | サーバーは `forum`、`features/forum/` に一覧、投稿、通知、自分の投稿、管理など。標準で非表示。ナビゲーション設定で表示可能 |
| 聴講 | 専用入口なし。授業情報共有と全学時間割は開発継続中 |

新しいミニアプリは入口、ルート、画面、data、エラー状態までそろえます。

## 関連項目

[キャンパス](/ja/docs/client/campus/) · [更新](/ja/docs/client/updates/) · [ディレクトリ](/ja/docs/client/project-structure/) · [ユーザーガイド](/ja/docs/user/)
