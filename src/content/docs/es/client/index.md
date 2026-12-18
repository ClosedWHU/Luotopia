---
title: "Desarrollo del cliente"
description: "Documentación del cliente Flutter"
sidebar:
  order: 0
  label: "Resumen"
---

El cliente multiplataforma está en `app/` del monorepo y combina Flutter, Riverpod, Material 3 y go_router.

| Tema | Documentación |
|---|---|
| Entorno | [Preparación](/es/docs/client/setup/) |
| Organización | [Arquitectura](/es/docs/client/architecture/) · [Directorios](/es/docs/client/project-structure/) · [Módulos por función](/es/docs/client/feature-architecture/) |
| UI | [Estado](/es/docs/client/state-management/) · [Componentes](/es/docs/client/components/) · [Plataformas](/es/docs/client/multi-platform/) |
| API | [Autenticación](/es/docs/client/auth/) · [Integración](/es/docs/client/api-integration/) |
| Campus | [Desarrollo](/es/docs/client/campus/) · [Acceso académico](/es/docs/client/campus-whu-auth/) · [Catálogo](/es/docs/client/campus-sub-apps/) · [WebView](/es/docs/client/webview/) |
| Funciones | [Mapa de módulos](/es/docs/client/features/) · [Actualizaciones](/es/docs/client/updates/) · [Configuración remota](/es/docs/client/cloud-control/) · [SDUI](/es/docs/client/sdui/) |
| Mantenimiento | [Pruebas](/es/docs/client/testing/) · [Migraciones](/es/docs/client/removed-and-migrated/) |

[Guía de uso](/es/docs/user/)

## Reglas obligatorias

- Material 3 con indicadores M3E y `showAppSnackBar*`.
- API de la aplicación con `Authorization: Bearer`, sin HMAC.
- La sesión académica de WHU se queda en el dispositivo (`whu_auth`).
- El cliente consulta el tiempo directamente al proveedor.
- Paquetes y scripts proceden del sitio oficial `www.whu.sb`. No se usa `system/update`.

La documentación pública cubre contratos y límites de implementación. Omite secretos y detalles de protocolos externos.
