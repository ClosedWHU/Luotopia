---
title: "Autenticación y cuentas"
description: "JWT de Luotopia, sesión académica y servidor de desarrollo"
sidebar:
  order: 8
  label: "Autenticación y cuentas"
---

Mantén separadas las dos identidades y sus credenciales.

| | WHU | Luotopia |
|---|---|---|
| Código | `features/whu_auth/` | `features/luotopia_auth/` |
| Uso | Horario, notas, reservas, deportes y tarjeta | Comunidad, reseñas y API en la nube |
| Almacenamiento | Sesión y cookies locales | access + refresh token |
| Envío a la API de Luotopia | No | Bearer |

[Guía de uso](/es/docs/user/)

## JWT de Luotopia

1. `LuotopiaAuthRepository` gestiona el acceso y registro mediante identity.
2. Guarda los tokens en almacenamiento seguro (`core/security`).
3. `api_providers.dart` añade `Authorization: Bearer …`.
4. Tras un 401, el interceptor llama a `refreshSession`. Si funciona, reintenta la solicitud. Si falla, borra la sesión.

`/api/v1/*` requiere autenticación salvo excepciones del servidor.

## Base URL

| Ajuste | Valor |
|---|---|
| `AppConfig.apiBaseUrl` | `https://luotopia-api-prod.tsinbei.cn` o `LUOTOPIA_API_URL` al compilar |
| `customServerUrl` | Sustituye solo la API de negocio. Emulador `http://10.0.2.2:6262`, dispositivo físico `http://<IP-LAN>:6262` |
| `AppConfig.siteBaseUrl` | `https://www.whu.sb` para actualizaciones, documentos legales y enlaces |

Ajustes → Desarrollo está activo en debug/profile. En versiones estables requiere `developer.channel`.

## Seguridad de Luotopia

`luotopia_auth` también gestiona claves de acceso para entrar sin contraseña, segundo factor o verificación reforzada, TOTP, códigos de recuperación MFA, cierre de otras sesiones, emisión y gestión de claves y secretos de API y vinculación o desvinculación de Ham OAuth2.

## WHU

`whu_auth` ofrece acceso CAS nativo, TOTP, dispositivos de confianza, servicios académicos (datarepo) y derivaciones médicas de pago propio (zyfzzd). Puede renovar la sesión tras mucho tiempo en segundo plano. Usa `AppWebViewPage` para cookies y cabeceras.

> [!IMPORTANT]
> Nunca incluyas cookies académicas en el cuerpo ni las cabeceras REST de Luotopia para delegar consultas.

[Sesiones WHU](/es/docs/client/campus-whu-auth/) · [API](/es/docs/client/api-integration/) · [Campus](/es/docs/client/campus/) · [Migraciones](/es/docs/client/removed-and-migrated/)
