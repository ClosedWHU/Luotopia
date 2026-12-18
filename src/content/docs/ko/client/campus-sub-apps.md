---
title: "캠퍼스 미니 앱 목록"
description: "sub_apps 구조와 공유 범위"
sidebar:
  order: 12
  label: "미니 앱"
---

캠퍼스 진입점과 개별 앱을 분리합니다. 경로는 `app/lib/` 기준입니다.

## 배치

- `features/pages/campus/presentation/pages/campus_page.dart`: 날씨, 버스, 격자
- `features/pages/campus/sub_apps/`: 개별 앱
- `features/campus_bus/`: 캠퍼스에서 참조하는 버스 데이터와 카드(`sub_apps` 외부)
- `features/pages/campus/README.md`: 배치 규칙

`sub_apps/` 바로 아래는 실제 앱만 두고 보조 처리는 앱 내부에 둡니다.

## `sub_apps/`

| 디렉터리 | 기능 |
|---|---|
| `timetable/` | 시간표 (`course_import/`) |
| `score/` | 성적·성적표 |
| `study_status/` | 이수 현황 |
| `empty_classroom/` | 빈 강의실 |
| `seat_reservation/` | 도서관 좌석 예약 |
| `sports_reservation/` | 체육 시설 |
| `lepao/` | Lepao 기록, 경로, 업로드 |
| `luojia_ecard/` | 뤄자 E 카드 WebView |
| `water_control/` | 급수 코드 |
| `school_net/` | 교내 인터넷 |
| `medical_service/` | 대학 병원 보고서. 분석 스크립트 핫 업데이트 지원 |
| `calendar/` | 학사력 |
| `email/` | 교내 메일 |
| `messages/` | 메시지 |
| `bus/` | 버스 전체 화면 |
| `zhihui_luojia/` | 스마트 뤄자 WebView |
| `library/` | OPAC 대출·반납 알림 |
| `vpn/` | aTrust VPN (`flutter_sangfor_atrust`, `flutter_sangfor` 는 앱 내부 HTTP 프록시 전용) |
| `water_electric_fee/` | 수도·전기 요금 납부 |
| `campus_map/` | 교내 지도 |
| `major_info/` | 전공과 교육과정 |
| `dining/` | 식당 UI. 도메인과 데이터는 `features/dining/` |
| `chaoxing/` | Chaoxing 수업, 출석, 동영상 |
| `cs_eban/` | CS Yiban 포상 |
| `cg/` | Xiji 실습·수업 |
| `ebike/` | Zhiyin·Mango 전기 자전거 |

ID와 순서는 `campus_page.dart`의 `gridApps`와 사용자 설정을 따릅니다. 필요한 계층만 만들고 빈 디렉터리는 두지 않습니다. 화면만 있으면 `presentation/`만 두어도 됩니다.

- `presentation/`: 화면, 컴포넌트, ViewModel
- `domain/`: 모델, 유스케이스, 저장소 인터페이스
- `data/`: 서비스, 어댑터, 데이터 소스, 저장소 구현

## 공유 기능

아래 기능은 미니 앱 외부에 둡니다. 앱에서 공유 기능으로만 의존할 수 있습니다.

- `features/whu_auth/`, `features/luotopia_auth/`
- `features/hot_update/`
- `features/components/wallpaper/`
- `shared/presentation/widgets/app_web_view_page.dart`
- `shared/domain/`, `shared/data/` (일정·수업 등)

## 이전 표

| 이전 경로 | 새 경로 |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## 추가 절차

1. `sub_apps/<name>/` 에서 전체 흐름을 구현합니다.
2. `campus_page.dart` → `gridApps` 에 진입점을 추가합니다.
3. `app_route_paths.dart` + `campus_*_routes` 에 등록합니다.
4. 분석을 갱신한다면 `ParserNames`와 [공식 사이트 manifest](/ko/docs/client/updates/)를 동기화합니다.

경로가 바뀌어도 딥 링크 호환성을 유지하고 이동에 따라 import를 수정합니다.

## 관련 항목

[캠퍼스](/ko/docs/client/campus/) · [기능 목록](/ko/docs/client/features/)
