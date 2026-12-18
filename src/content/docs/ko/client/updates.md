---
title: "앱 및 스크립트 업데이트"
description: "app_update, hot_update와 공식 사이트의 역할"
sidebar:
  order: 15
  label: "업데이트"
---

다음 두 방식을 구분하세요.

| | 앱 업데이트 | 핫 업데이트 |
|---|---|---|
| 코드 | `features/app_update` | `features/hot_update` |
| 배포물 | APK, 데스크톱 패키지 등 | JS 분석 스크립트 |
| URL | `GET /api/releases/latest` | `/hot-update/manifest.json` |
| 검증 | 인증 불필요 | Ed25519, 체크섬, 샌드박스 테스트 |

둘 다 공식 사이트에서 받으며 서비스 서버 `:6262`의 `system`을 거치지 않습니다.

## 앱 업데이트 확인

- **설정 → 앱 정보 → 업데이트 확인**. 시작 시 안내할 수도 있습니다.
- 개발자 설정 `receivePrereleaseUpdates`(기본 켜짐)가 `?prerelease=1` 포함 여부를 정합니다. [이전 판단 방식](/ko/docs/client/removed-and-migrated/#이전-업데이트-판단)을 참고하세요.
- 정식 버전이 없고 베타를 제외하면 `not_found`로 확인 실패가 표시됩니다.

## 핫 업데이트

- `DefaultScripts`는 빌드에 포함된 대체 스크립트입니다.
- 다운로드 → 서명 검증 → 샌드박스 → 디스크 캐시 순서입니다.
- 기본값과 캐시 모두 없으면 `getScript`가 예외 없이 빈 문자열을 반환하고 설정에 로컬 없음·클라우드 vN으로 표시합니다.
- `ParserNames` 추가 시 가능하면 기본값을 제공하고 최소한 예외로 UI나 로딩이 멈추지 않게 합니다.

공개 문서에는 처리 과정과 실패 동작만 설명하고 비밀 키나 스크립트 전문을 싣지 않습니다.

## 관련 항목

[기능 목록](/ko/docs/client/features/) · [설정](/ko/docs/user/settings/)
