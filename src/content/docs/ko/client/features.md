---
title: "기능 모듈 목록"
description: "구현 완료 및 개발 중인 기능 위치"
sidebar:
  order: 14
  label: "기능 목록"
---

최신 상태는 `app/README.md`를 확인하세요.

## 지원 기능

| 기능 | 위치 |
|---|---|
| 시간표(학사, WakeUp, 편집) | `pages/campus/sub_apps/timetable` + 홈 격자 |
| 성적 | `sub_apps/score` |
| 이수 현황 | `sub_apps/study_status` |
| 빈 강의실 | `sub_apps/empty_classroom` |
| 좌석 예약 | `sub_apps/seat_reservation` |
| 체육 시설 | `sub_apps/sports_reservation` |
| E 카드·결제 코드 | `luojia_ecard`, `ecard_paycode` |
| 교내 버스 | `campus_bus` + `sub_apps/bus` (카드와 격자: `campus_page`) |
| 대학 병원 보고서 | `sub_apps/medical_service` + 갱신 가능한 medical 분석 스크립트 |
| 교내 인터넷과 요금 | `sub_apps/school_net` |
| 급수 코드 | `sub_apps/water_control` |
| 수도·전기 요금 | `sub_apps/water_electric_fee` |
| 메일·메시지 | `sub_apps/email`, `messages` |
| 스마트 뤄자 | `sub_apps/zhihui_luojia` |
| 학사력 | `sub_apps/calendar` |
| 교내 지도 | `sub_apps/campus_map` (벡터·위성, POI, 버스·전기 자전거 오버레이) |
| 전공·교육과정 | `sub_apps/major_info` |
| 도서 대출 | `sub_apps/library` (OPAC 대출과 반납 알림) |
| Chaoxing | `sub_apps/chaoxing` (수업, 출석, 동영상) |
| CS Yiban | `sub_apps/cs_eban` (포상) |
| Xiji | `sub_apps/cg` (실습과 수업) |
| 전기 자전거 | `sub_apps/ebike` (Zhiyin, Mango) |
| 식당 | `features/dining` + `sub_apps/dining` |
| 날씨 | `features/weather` |
| 목록, 일정, 알림 | `pages/list`, `item_editor`, `item_detail` |
| AI 채팅 | `pages/ai` + AI 설정, 실시간 음성 입력 (ASR) |
| AI 납부 지원(수도·전기, 인터넷) | `pages/ai` + `lib/toolkit` + 결제 화면 인계 |
| 수업 정보 공유 | `features/course_space` (분반 공유와 협업) |
| 소셜 | `features/social` (팔로우, 차단, DM) |
| 인증 정보 센터 | `features/account_center` (다중 계정 통합) |
| VPN (aTrust) | `sub_apps/vpn` (`flutter_sangfor_atrust`) |
| 배경화면과 테마 | 설정 화면 |
| 앱 업데이트 | `features/app_update` → `GET /api/releases/latest` |
| JS 업데이트 | `features/hot_update` → `/hot-update/manifest.json` |
| 원격 설정(앱·기능) | `core/cloud_control` + `core/config/sub_app_config.dart` |

## 개발 중·임시 구현

| 기능 | 상태 |
|---|---|
| 게시판 | 서버는 `forum`, `features/forum/`에 목록, 글, 알림, 내 글, 관리 등 구현. 기본 숨김, 탐색 메뉴 설정에서 표시 가능 |
| 청강 | 전용 메뉴 없음. 수업 정보 공유와 전체 시간표는 계속 개발 중 |

새 미니 앱은 진입점, 경로, 화면, data, 오류 상태까지 함께 구현합니다.

## 관련 항목

[캠퍼스](/ko/docs/client/campus/) · [업데이트](/ko/docs/client/updates/) · [디렉터리](/ko/docs/client/project-structure/) · [사용자 가이드](/ko/docs/user/)
