---
title: "인증과 계정"
description: "Luotopia JWT, WHU 학사 세션, 개발 서버"
sidebar:
  order: 8
  label: "인증과 계정"
---

인증 정보와 용도가 다른 두 체계를 섞어 쓰지 마세요.

## 비교

| | WHU | Luotopia |
|---|---|---|
| 코드 | `features/whu_auth/` | `features/luotopia_auth/` |
| 용도 | 시간표, 성적, 좌석, 시설, E 카드 등 | 커뮤니티 및 평가 API |
| 저장 | 기기 세션·Cookie | 액세스·갱신 토큰 |
| Luotopia API 전송 | 없음 | Bearer |

[사용자 가이드](/ko/docs/user/)

## Luotopia JWT

1. 로그인·가입: `LuotopiaAuthRepository` → identity
2. 토큰 → 보안 저장소 (`core/security`)
3. `api_providers.dart` → `Authorization: Bearer …`
4. 401이면 인터셉터가 `refreshSession`을 호출해 성공 시 재시도하고 실패 시 세션을 삭제합니다.

`/api/v1/*`는 서버가 허용한 예외 외에는 로그인이 필요합니다.

## Base URL

| 설정 | 값 |
|---|---|
| `AppConfig.apiBaseUrl` | `https://luotopia-api-prod.tsinbei.cn` (빌드 시 `LUOTOPIA_API_URL`로 변경 가능) |
| `customServerUrl` | Android 에뮬레이터 `http://10.0.2.2:6262`, 실제 기기 `http://<LAN-IP>:6262` |
| `AppConfig.siteBaseUrl` | `https://www.whu.sb` (업데이트, 법률 문서, 관련 링크) |

**설정 → 개발자**는 debug/profile에서 기본 활성화되며 안정 버전은 `developer.channel`에서 허용합니다. `customServerUrl`은 서비스 서버만 바꾸고 `siteBaseUrl`에는 영향이 없습니다.

## Luotopia 보안

`features/luotopia_auth/`는 패스키(비밀번호 없는 로그인, 2차 인증, 추가 인증), TOTP, MFA 복구 코드, 다중 세션 관리(다른 기기 로그아웃), API Key + Secret 발급·관리, Ham OAuth2 연동·해제도 담당합니다.

## WHU 학사 인증

로그인 화면과 설정의 WHU 계정에 `whu_auth`를 사용합니다. 네이티브 CAS, CAS TOTP, 신뢰 기기, 학사(datarepo), 자비 진료 의뢰(zyfzzd)를 지원합니다. 백그라운드에 오래 머물면 세션을 갱신할 수 있습니다. 교내 WebView는 `AppWebViewPage`로 Cookie와 헤더를 전달합니다. [학사 인증](/ko/docs/client/campus-whu-auth/)

## 이전

[제거 및 이전](/ko/docs/client/removed-and-migrated/)에서 공통 HMAC과 이전 디렉터리를 확인하세요.

> [!IMPORTANT]
> 학사 Cookie를 Luotopia REST 본문이나 헤더에 넣어 서버가 대신 조회하도록 하지 마세요.

## 관련 항목

[API](/ko/docs/client/api-integration/) · [캠퍼스](/ko/docs/client/campus/) · [제거 및 이전](/ko/docs/client/removed-and-migrated/)
