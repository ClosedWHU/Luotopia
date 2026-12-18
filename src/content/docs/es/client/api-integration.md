---
title: "Integración de API"
description: "Dio, Bearer JWT y customServerUrl"
sidebar:
  order: 9
  label: "Integración de API"
---

## Convenciones

| Elemento | Implementación |
|---|---|
| Dio | `core/api/api_providers.dart` |
| OpenAPI | `core/api_client/` y `packages/luotopia_course_api` para cursos compartidos |
| Login | `features/luotopia_auth/` |
| Autorización | `Authorization: Bearer <token>` |
| Identidad | `luotopiaClientIdentityInterceptor` añade `X-App-Version` (`1.4.0+42`), `X-App-Platform` (android/ios/…) y User-Agent con versión |
| DPoP (RFC 9449) | `core/api/dpop_interceptor.dart` firma con la clave del dispositivo. El acceso o la renovación vinculan el token a `cnf.jkt`. Cada solicitud posterior demuestra posesión. Clientes antiguos sin clave usan Bearer. |
| 401 | Renovar y reintentar |
| 426 | `UpgradeGateInterceptor` → `AppUpgradeGate.onUpgradeRequired` → diálogo obligatorio de actualización |
| Deprecation/Sunset | `onDeprecated` avisa como máximo una vez por semana según la fecha límite |
| Servidor personalizado | `customServerUrl` |
| Firma | Sin HMAC en la API de negocio. Algunos servicios externos, como las reservas de asientos, tienen HMAC propio. |
| Sitio oficial | `package:http` para actualizaciones y enlaces |

`AltchaInterceptor` (`core/api/altcha_interceptor.dart`) resuelve el reto y adjunta la prueba `X-Altcha` en `luotopiaBaseDioProvider` y el Dio de negocio para acceso, registro y códigos de correo. Esta prueba verifica la interacción humana.

`core/api/upgrade_gate.dart` observa 426 y `Deprecation`. `AppUpdateStartupTask` instala `features/app_update/presentation/upgrade_gate_binding.dart`. Se reutilizan la comprobación de versiones y el instalador. La API del sitio oficial sigue disponible ante un 426.

## Base URL

Separa el Dio de negocio de `siteBaseUrl`. [Autenticación](/es/docs/client/auth/#base-url)

```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → reintentar
```

## Seguridad e integración

Usa HTTPS en producción, JWT de usuario y autorización en el servidor. Limita las cookies académicas a `whu_auth`.

- [ ] `/health` responde
- [ ] El puerto de desarrollo coincide con `server.port`
- [ ] Se envía Bearer tras iniciar sesión

[Entorno](/es/docs/client/setup/) · [Autenticación](/es/docs/client/auth/)
