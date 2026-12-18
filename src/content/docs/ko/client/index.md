---
title: "클라이언트 개발"
description: "Flutter 클라이언트 문서"
sidebar:
  order: 0
  label: "개요"
---

Flutter 앱(Riverpod + Material 3 + go_router) 코드는 모노레포의 `app/`에 있습니다. 사이드바는 권장 읽기 순서입니다.

| 목적 | 문서 |
|---|---|
| 환경·연동 | [환경 설정](/ko/docs/client/setup/) |
| 구조 | [설계](/ko/docs/client/architecture/) · [디렉터리](/ko/docs/client/project-structure/) · [기능별 규칙](/ko/docs/client/feature-architecture/) |
| 상태·UI | [상태 관리](/ko/docs/client/state-management/) · [UI](/ko/docs/client/components/) · [플랫폼 대응](/ko/docs/client/multi-platform/) |
| 로그인·API | [인증](/ko/docs/client/auth/) · [API 연동](/ko/docs/client/api-integration/) |
| 교내 서비스 | [캠퍼스](/ko/docs/client/campus/) · [학사 인증](/ko/docs/client/campus-whu-auth/) · [미니 앱](/ko/docs/client/campus-sub-apps/) · [WebView](/ko/docs/client/webview/) |
| 기능과 배포 | [기능 목록](/ko/docs/client/features/) · [업데이트](/ko/docs/client/updates/) · [원격 설정](/ko/docs/client/cloud-control/) · [SDUI](/ko/docs/client/sdui/) |
| 유지보수 | [테스트](/ko/docs/client/testing/) · [제거 및 이전](/ko/docs/client/removed-and-migrated/) |

[사용자 가이드](/ko/docs/user/)

## 필수 규칙

- UI는 Material 3, M3E 로딩 표시, SnackBar는 `showAppSnackBar*`를 사용합니다.
- 서비스 API는 `Authorization: Bearer`로 인증하고 요청에 HMAC 서명을 붙이지 않습니다.
- WHU 학사 세션은 기기에만 둡니다(`whu_auth`). 날씨는 외부에서 직접 가져옵니다.
- 앱과 스크립트 업데이트는 공식 사이트 `www.whu.sb`에서 받습니다. 서비스 서버의 `system/update`는 사용하지 않습니다.
- [기능별 규칙](/ko/docs/client/feature-architecture/)에서 각 계층과 이전 상태를 확인하세요. 공개 문서는 계약과 구현 경계만 다루며 외부 프로토콜 세부 정보나 비밀 키는 포함하지 않습니다.
