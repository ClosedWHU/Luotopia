---
title: "キャンパスのミニアプリ一覧"
description: "sub_apps の構成と共有範囲"
sidebar:
  order: 12
  label: "ミニアプリ"
---

キャンパスの入口と個別アプリを分離します。パスは `app/lib/` 基準です。

## 配置

- `features/pages/campus/presentation/pages/campus_page.dart`: 天気、バス、グリッド
- `features/pages/campus/sub_apps/`: 個別アプリ
- `features/campus_bus/`: キャンパスから参照するバスのデータとカード（`sub_apps` 外）
- `features/pages/campus/README.md`: 配置規約

`sub_apps/` 直下は実際のアプリに限り、補助処理はその中に置きます。

## `sub_apps/`

| ディレクトリ | 機能 |
|---|---|
| `timetable/` | 時間割 (`course_import/`) |
| `score/` | 成績・成績表 |
| `study_status/` | 履修状況 |
| `empty_classroom/` | 空き教室 |
| `seat_reservation/` | 図書館の座席予約 |
| `sports_reservation/` | スポーツ施設 |
| `lepao/` | 楽跑の履歴、経路、アップロード |
| `luojia_ecard/` | 珞珈 E カード WebView |
| `water_control/` | 給水コード |
| `school_net/` | 学内ネット |
| `medical_service/` | 大学病院の報告書。解析スクリプト更新対応 |
| `calendar/` | 学年暦 |
| `email/` | 学内メール |
| `messages/` | メッセージ |
| `bus/` | バス詳細画面 |
| `zhihui_luojia/` | 智慧珞珈 WebView |
| `library/` | OPAC 貸出・返却通知 |
| `vpn/` | aTrust VPN (`flutter_sangfor_atrust`, `flutter_sangfor` はアプリ内 HTTP プロキシのみ) |
| `water_electric_fee/` | 光熱費の支払い |
| `campus_map/` | 学内地図 |
| `major_info/` | 専攻と履修計画 |
| `dining/` | 食堂の薄い UI。ドメインとデータは `features/dining/` |
| `chaoxing/` | 超星学習通の授業、出席、動画 |
| `cs_eban/` | CS 易办の表彰 |
| `cg/` | 希冀の実習・授業 |
| `ebike/` | 知音・芒果の電動自転車 |

ID と順序は `campus_page.dart` の `gridApps` と利用者の設定に従います。必要な層だけ作り、空のディレクトリは残しません。画面だけなら `presentation/` のみで構いません。

- `presentation/`: 画面、部品, ViewModel
- `domain/`: モデル、ユースケース、リポジトリのインターフェース
- `data/`: サービス、アダプター、データソース、リポジトリ実装

## 共有機能

以下はミニアプリの外に置きます。アプリから共有機能への依存のみ許可します。

- `features/whu_auth/`, `features/luotopia_auth/`
- `features/hot_update/`
- `features/components/wallpaper/`
- `shared/presentation/widgets/app_web_view_page.dart`
- `shared/domain/`, `shared/data/` (予定・授業など)

## 移行表

| 旧パス | 新パス |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## 追加手順

1. `sub_apps/<name>/` で一連の操作を実装します。
2. `campus_page.dart` → `gridApps` に入口を追加します。
3. `app_route_paths.dart` + `campus_*_routes` に登録します。
4. 解析を更新するなら `ParserNames` と[公式サイトの manifest](/ja/docs/client/updates/)を同期します。

パス変更時もディープリンクと互換性を保ち、移動に伴い import を修正します。

## 関連項目

[キャンパス](/ja/docs/client/campus/) · [機能一覧](/ja/docs/client/features/)
