---
title: "Desarrollo de Campus"
description: "Aplicaciones, whu_auth y WebView"
sidebar:
  order: 10
  label: "Campus"
---

La página principal está en `features/pages/campus/`. Cada directorio de primer nivel corresponde a una aplicación concreta e incluye sus procesos auxiliares.

```text
lib/features/pages/campus/sub_apps/<nombre>/
```

[Catálogo](/es/docs/client/campus-sub-apps/) · [Sesiones WHU](/es/docs/client/campus-whu-auth/) · [WebView](/es/docs/client/webview/)

## Orden de desarrollo

1. Determina si hay cambios remotos o solo consultas.
2. Comprueba y renueva la sesión con `whu_auth`.
3. Solicita y convierte datos en `data`.
4. Distingue carga, vacío, error y ausencia de sesión.
5. Integra ruta y acceso juntos.

## Responsabilidades

| Función | Cliente | Servidor |
|---|---|---|
| Horario personal | Conexión directa | Sin cookies |
| Aulas y datos básicos | UI + API opcional | `campus/*` |
| Tarjeta, asientos y deportes | Sesión local y WebView | Sin guardar contraseñas |
| Reseñas | Sincronización mínima de notas | identity / course_review |
| Autobús | `CampusBusCard` + preferencias | Sin servidor de negocio |
| Instalador y scripts | `www.whu.sb` | Fuera de `system` |

## Tarjeta de autobús

`campus_page.dart`:

```text
showBusPreview = layout.showBusPreviewCard
```

- `true`: muestra la tarjeta y añade `bus` a `excludedAppIds`.
- `false`: solo se muestra el icono salvo si figura en `hiddenAppIds`.

No condiciones la tarjeta al inicio de sesión. El interruptor debe funcionar incluso sin cuenta activa. Colócalo debajo del tiempo y el autobús y encima de la barra de edición.

[Autenticación](/es/docs/client/auth/) · [Módulos](/es/docs/client/features/) · [Guía de uso](/es/docs/user/)
