---
title: "API 연동"
description: "Dio, Bearer JWT, customServerUrl"
sidebar:
  order: 9
  label: "API 연동"
---

## 규칙

| 항목 | 위치와 동작 |
|---|---|
| Dio | `core/api/api_providers.dart` |
| OpenAPI | `core/api_client/`, 수업 정보 공유: `packages/luotopia_course_api` |
| Luotopia | `features/luotopia_auth/` |
| JWT | `Authorization: Bearer <token>` |
| 클라이언트 | `luotopiaClientIdentityInterceptor` → `X-App-Version` (`1.4.0+42`), `X-App-Platform` (android/ios/…), 버전이 포함된 User-Agent |
| `DPoP` (RFC 9449) | `core/api/dpop_interceptor.dart` 에서 기기 키로 증명에 서명. 로그인·갱신 시 `cnf.jkt`로 연결하고 이후 소유 증명. 키 없는 이전 버전은 일반 Bearer |
| 401 | 갱신 후 재시도 |
| 426 | `UpgradeGateInterceptor` → `AppUpgradeGate.onUpgradeRequired` → 닫을 수 없는 업데이트 대화상자 |
| Deprecation/Sunset | `onDeprecated` → sunset별 주 1회까지 알림 |
| 서버 | `customServerUrl` |
| HMAC | 서비스 API 미사용. 좌석 예약 등 외부 서명은 별도. 보호 작업은 `X-Altcha` |
| HTTP | `package:http` (공식 사이트 업데이트, 관련 링크) |

`core/api/altcha_interceptor.dart`의 `AltchaInterceptor`는 `luotopiaBaseDioProvider` / 서비스 Dio에서 로그인, 가입, 이메일 인증 코드 전송 등의 챌린지를 풀고 서명과 별도의 증명 `X-Altcha`를 추가합니다.

`core/api/upgrade_gate.dart`의 인터셉터와 `AppUpgradeGate`가 426 / `Deprecation`을 감시합니다. 시작 시 `AppUpdateStartupTask`가 `features/app_update/presentation/upgrade_gate_binding.dart`를 등록합니다. 업데이트 확인과 설치 프로그램을 재사용하며 426 중에도 공식 사이트 릴리스 API는 사용할 수 있습니다.

## Base URL

서비스 Dio와 공식 사이트 `siteBaseUrl`은 분리합니다. [인증](/ko/docs/client/auth/#base-url)

## 연결 예시

```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → 재시도
```

## 보안

운영 환경에서는 HTTPS, 사용자 JWT와 서버 측 권한 검사를 사용합니다. 학사 Cookie는 `whu_auth`에서만 사용합니다.

## 연동 점검

- [ ] `/health` 접속 가능
- [ ] 개발자 URL 포트 = `server.port`
- [ ] 로그인 후 Bearer 추가

## 관련 항목

[환경 설정](/ko/docs/client/setup/) · [인증](/ko/docs/client/auth/)
