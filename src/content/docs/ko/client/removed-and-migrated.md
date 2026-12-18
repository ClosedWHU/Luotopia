---
title: "제거 및 이전"
description: "클라이언트에서 폐기된 프로토콜, 디렉터리와 동작"
sidebar:
  order: 17
  label: "제거 및 이전"
---

클라이언트에만 해당합니다. 새 코드는 과거 문서나 브랜치 대신 현재 규칙을 따르세요.

## 공통 HMAC 서명

| 이전 방식 | 현재 방식 |
|---|---|
| `X-Api-Sign` / `X-Api-Ts`, 고정 공통 `api_secret` | HTTPS + `Authorization: Bearer <token>`, 필요 시 사용자별 API 인증 정보 |

서비스 요청 본문에 공통 HMAC을 붙이지 않습니다. `X-Api-Key` / `X-Api-Secret`은 제한된 권한의 개별 연동용입니다.

## 이전 캠퍼스 구조

시간표 가져오기 등은 `features/pages/campus/sub_apps/`로 옮겼습니다. [이전 표](/ko/docs/client/campus-sub-apps/#이전-표)를 확인하고 `sub_apps/course_import/`를 새로 만들지 말고 `sub_apps/timetable/course_import/`에 두세요.

## 이전 업데이트 판단

Release / stable도 채널에 따라 프리릴리스를 제외하지 않습니다. 기본으로 켜진 `receivePrereleaseUpdates`가 결정합니다. [업데이트](/ko/docs/client/updates/)

## 피해야 할 사항

- 미공개 서비스 API, 디버그 스위치, 내부 WebView 브리지 이름 의존
- Luotopia API에 WHU Cookie 전송
- 이전 중 export 전달이 있더라도 과거 경로에서 import하기

## 관련 항목

[인증](/ko/docs/client/auth/) · [API](/ko/docs/client/api-integration/)
