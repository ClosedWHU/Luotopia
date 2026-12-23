---
title: "Authentication and accounts"
description: "Luotopia JWTs, WHU sessions and server overrides"
sidebar:
  order: 8
  label: "Authentication and accounts"
---

## Separate identities
| Module | Scope |
|---|---|
| `features/whu_auth/` | Local cookies for courses, grades, reservations and cards. Never send to Luotopia. |
| `features/luotopia_auth/` | Access and refresh tokens for community and review APIs. |

## Luotopia JWT
`LuotopiaAuthRepository` handles registration and login through identity. Store tokens securely via `core/security`. In `api_providers.dart`, inject `Authorization: Bearer …`. On 401 call `refreshSession`, retry on success or clear the session on failure. Routes under `/api/v1/*` require login unless explicitly exempt.

## Base URL
- `AppConfig.apiBaseUrl` defaults to `https://luotopia-api-prod.tsinbei.cn`. Set `LUOTOPIA_API_URL` at build time or override via `customServerUrl` in developer settings. See [setup](/en/docs/client/setup/).
- `AppConfig.siteBaseUrl` stays at `https://www.whu.sb` for releases, scripts, legal pages and links.

## Security
Luotopia supports passkeys for passwordless, second-factor and step-up authentication, TOTP, MFA recovery codes, remote sign-out, API key and secret management, and linking or unlinking Ham OAuth2.

WHU supports native CAS, TOTP, trusted devices, datarepo and zyfzzd referrals. Refresh academic sessions after long background periods. Use `AppWebViewPage` for campus cookies and headers. See [WHU sessions](/en/docs/client/campus-whu-auth/) and [migration](/en/docs/client/removed-and-migrated/).

> [!IMPORTANT]
> Never include academic cookies in Luotopia REST bodies or headers for server-side retrieval.
