---
title: "Actualizar la app y los scripts"
description: "Responsabilidades de app_update, hot_update y el sitio oficial"
sidebar:
  order: 15
  label: "Actualizaciones"
---

Ambos mecanismos usan el sitio oficial, fuera del dominio `system` del servidor de negocio en `:6262`.

| | Paquete | Scripts |
|---|---|---|
| Código | `features/app_update` | `features/hot_update` |
| Contenido | APK, instaladores | Analizadores JS |
| Origen | `GET /api/releases/latest` | `/hot-update/manifest.json` |
| Verificación | Sin autenticación | Ed25519 + checksum + sandbox |

## Buscar actualizaciones

En Ajustes → Acerca de o mediante un aviso al iniciar. La opción de desarrollo `receivePrereleaseUpdates`, activa por defecto, controla `?prerelease=1`. Si se desactiva y no hay versión estable, `not_found` se muestra como error. Consulta [Migraciones](/es/docs/client/removed-and-migrated/#canal-de-actualizaciones).

## Scripts en caliente

- `DefaultScripts` incluye los scripts de reserva en el paquete.
- Descarga → verifica la firma → prueba en sandbox → guarda en caché.
- Sin reserva ni caché, `getScript` devuelve una cadena vacía sin lanzar excepciones. Ajustes indica que falta la versión local y muestra vN remota.
- Al ampliar `ParserNames`, añade una reserva o garantiza que la carga y la UI no se bloqueen.

Documenta el flujo y los fallos sin publicar claves privadas ni scripts completos.

[Módulos](/es/docs/client/features/) · [Ajustes](/es/docs/user/settings/)
