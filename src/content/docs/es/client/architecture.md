---
title: "Arquitectura general"
description: "Organización por función, MVVM y Riverpod"
sidebar:
  order: 2
  label: "Arquitectura general"
---

El cliente agrupa el código por función y usa MVVM ligero con Riverpod.

## Capas

| Capa | Responsabilidad |
|---|---|
| `presentation` | Pantallas, widgets y ViewModel/Notifier para el estado de la interfaz |
| `domain` | Entidades, reglas e interfaces de repositorios independientes de la UI de Flutter |
| `data` | DTO, conversiones y repositorios locales o de red |

`app/` integra el arranque, las rutas y el marco global. Consulta [Directorios](/es/docs/client/project-structure/).

```mermaid
flowchart TB
  UI[presentation / pages]
  VM[Notifier / ViewModel]
  DOM[domain]
  DATA[data]
  CORE[core]
  UI --> VM
  VM --> DOM
  DATA --> DOM
  VM --> DATA
  UI --> CORE
```

## Estado

Usa `Notifier` / `AsyncNotifier` con `autoDispose`, `Provider` / `NotifierProvider` para inyección, `ref.read` para lecturas puntuales y `ref.watch` para suscribirte al construir la UI. [Riverpod](/es/docs/client/state-management/)

## Red

Dio en `core/api/api_providers.dart`, OpenAPI en `core/api_client`, Bearer con renovación tras 401. Para el sitio oficial y Pages Functions usa `http` + `AppConfig.siteBaseUrl`.

[API](/es/docs/client/api-integration/) · [Autenticación](/es/docs/client/auth/) · [Actualizaciones](/es/docs/client/updates/)

## UI

Material 3 con componentes M3E. Guarda los widgets en `shared` o en su módulo. Usa `showAppSnackBar*` / `rootScaffoldMessengerKey`.

[Componentes](/es/docs/client/components/) · [Convenciones](/es/docs/client/feature-architecture/) · [Módulos](/es/docs/client/features/) · [Campus](/es/docs/client/campus/) · `app/lib/README.md`
