---
title: "Funciones retiradas y migraciones"
description: "Protocolos, rutas y comportamientos obsoletos del cliente"
sidebar:
  order: 17
  label: "Migraciones"
---

## HMAC global

| Anterior | Actual |
|---|---|
| `X-Api-Sign`, `X-Api-Ts`, `api_secret` global | HTTPS + `Authorization: Bearer <token>` |

El cliente ya no firma el cuerpo de las solicitudes con HMAC global. Las credenciales de usuario `X-Api-Key` y `X-Api-Secret` son para integraciones con permisos limitados.

## Campus

La importación de clases y otras pantallas están en `features/pages/campus/sub_apps/`. Consulta [las rutas migradas](/es/docs/client/campus-sub-apps/#migración-de-rutas). Usa `sub_apps/timetable/course_import/`. No vuelvas a crear `sub_apps/course_import/`.

## Canal de actualizaciones

Las compilaciones release y stable también pueden recibir betas. Solo `receivePrereleaseUpdates` lo controla y viene activado. Consulta [Actualizaciones](/es/docs/client/updates/).

## Evita

- API, opciones de depuración o nombres internos del puente WebView sin documentación.
- Enviar cookies de WHU a la API de Luotopia.
- Importar rutas antiguas aunque aún haya reexportaciones.

[Autenticación](/es/docs/client/auth/) · [API](/es/docs/client/api-integration/)
