---
title: "API integration"
description: "Dio, Bearer JWT and customServerUrl"
sidebar:
  order: 9
  label: "API integration"
---

## Request handling
| Component | Behavior |
|---|---|
| Dio | `core/api/api_providers.dart`, `core/api_client/`, `packages/luotopia_course_api` for course sharing |
| `features/luotopia_auth/` | `Authorization: Bearer <token>`, refresh and retry on 401 |
| `luotopiaClientIdentityInterceptor` | Versioned User-Agent, `X-App-Version` (1.4.0+42), `X-App-Platform` (android/ios) |
| DPoP (RFC 9449) | `core/api/dpop_interceptor.dart` signs proofs with a device key. Login and refresh bind `cnf.jkt`. Legacy clients without keys use Bearer. |
| Altcha | `core/api/altcha_interceptor.dart` adds `X-Altcha` challenge proofs to protected login, registration and verification mail requests on `luotopiaBaseDioProvider` and business Dio. |

Business requests use no HMAC. Third-party seat reservations may have independent signing. Keep website requests on `package:http` with [siteBaseUrl](/en/docs/client/auth/#base-url).

## Upgrade gate
In `core/api/upgrade_gate.dart`, `UpgradeGateInterceptor` calls `AppUpgradeGate.onUpgradeRequired` on 426 for a mandatory dialog. Deprecation/Sunset triggers `onDeprecated` at most weekly per sunset. `AppUpdateStartupTask` installs `features/app_update/presentation/upgrade_gate_binding.dart`. It reuses release checks and installation through the unaffected website.

## Dio
```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → retry
```

## Checks
Use HTTPS in production, validate JWTs server-side and keep academic cookies in `whu_auth`. Test `/health`, match the developer URL to `server.port` and confirm Bearer after login.
