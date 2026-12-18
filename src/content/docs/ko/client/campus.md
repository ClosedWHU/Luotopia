---
title: "캠퍼스 기능 개발"
description: "미니 앱, whu_auth 및 WebView 규칙"
sidebar:
  order: 10
  label: "캠퍼스"
---

진입점은 `features/pages/campus/`입니다. 각 미니 앱은 다음과 같이 전용 디렉터리 하나를 가지며 보조 코드도 그 안에 둡니다.

```text
lib/features/pages/campus/sub_apps/<name>/
```

[미니 앱](/ko/docs/client/campus-sub-apps/) · [학사 인증](/ko/docs/client/campus-whu-auth/) · [WebView](/ko/docs/client/webview/)

## 개발 순서

1. 원격 상태 변경 여부로 조회형과 상호작용형을 구분합니다.
2. `whu_auth`로 로그인 확인과 갱신을 처리합니다.
3. data 계층에서 요청과 모델 변환을 처리합니다.
4. 로딩, 비어 있음, 오류, 미로그인 상태를 표시합니다.
5. 경로와 진입점을 함께 추가합니다.

## 서버와 역할 분담

| 기능 | 클라이언트 | 서버 |
|---|---|---|
| 개인 시간표 | 학사 직접 접속 | Cookie 받지 않음 |
| 빈 강의실 등 | UI와 선택적 API | `campus/*` |
| E 카드, 좌석, 시설 | 주로 기기 세션과 WebView | 비밀번호 보관 안 함 |
| 평가 자격 | 기기 성적에서 최소 정보 동기화 | identity / course_review |
| 버스 | `CampusBusCard`와 표시 설정 | 거치지 않음 |
| 앱과 스크립트 업데이트 | `www.whu.sb` | `system` 외부 |

## 버스 카드와 격자

`campus_page.dart`

```text
showBusPreview = layout.showBusPreviewCard
```

- true: 카드를 표시하고 `excludedAppIds`에 `bus`를 넣습니다.
- false: 카드를 숨기고 `hiddenAppIds`에 없으면 아이콘을 표시합니다.

미로그인 상태에서도 전환할 수 있도록 로그인으로 제한하지 않습니다. 스위치는 날씨·버스 카드 아래, 격자 편집 바 위에 둡니다.

## 관련 항목

[인증](/ko/docs/client/auth/) · [기능 목록](/ko/docs/client/features/) · [사용자 가이드](/ko/docs/user/)
