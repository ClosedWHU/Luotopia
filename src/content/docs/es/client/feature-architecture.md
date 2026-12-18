---
title: "Arquitectura por función en Flutter"
description: "Capas, organización y excepciones de migración"
sidebar:
  order: 4
  label: "Convenciones por función"
---

Convenciones de las fases 0 y 1 del plan interno de normalización.

## Estructura prevista

```text
lib/
  app/                 # Rutas y estructura global
  core/                # Cliente de API, ajustes, l10n y tema
  features/
    <feature_name>/
      data/            # Repositorios, DTO y almacenamiento local
      domain/          # Entidades, estado y lógica pura sin Dio, OpenAPI ni widgets
      presentation/    # pages, widgets, providers
  shared/              # UI y utilidades comunes
  toolkit/             # Ejecución de herramientas de IA
    application/       # Catálogo, definiciones y ejecución
    credentials/       # Proveedores de credenciales
    data/              # Adaptadores
    upstream/          # Integraciones externas (apple_shortcuts)
```

## Reglas

1. Coloca la lógica reutilizable en `features/<name>`, fuera de las páginas de `features/pages/...`.
2. `presentation` debe usar `data/*_repository.dart` sin escribir rutas de API directamente.
3. `domain` no importa `package:dio`, `package:openapi` ni widgets de Flutter.
4. Para Auth o solicitudes anónimas usa `luotopiaBaseDioProvider` (`core/api/luotopia_http.dart`). Para la API de la app usa `dioProvider` / OpenAPI (`core/api/api_providers.dart`). Para actualizaciones, documentos legales y enlaces usa `package:http` + `AppConfig.siteBaseUrl`.
5. Mantén separados `apiBaseUrl` (admite `customServerUrl`) y `siteBaseUrl`.
6. Procura que cada página tenga menos de 400 líneas. Extrae widgets o notifiers.
7. Prefiere [`showAppSnackBar*`](/es/docs/client/components/).
8. Los adaptadores de `toolkit/data` pueden reutilizar data y domain de los módulos. Las páginas acceden mediante proveedores de `toolkit/application`. Solo el traspaso a la pasarela usa directamente `toolkit/data/payment_checkout_vault.dart`. `packages/` contiene el núcleo de agentes independiente de Flutter.

## Migración

| Ruta | Estado |
|---|---|
| `features/forum`, `features/course_review`, `features/course_space` | Foro, reseñas y cursos compartidos independientes |
| `features/social` | Seguimiento, bloqueos y mensajes privados |
| `features/account_center` | Cuentas y credenciales |
| `features/dining` | Independiente con acceso mínimo en `sub_apps/dining` |
| `features/app_update`, `hot_update` | Independientes |
| `features/pages/ai` | Aún en pages |
| `features/weather` | Independiente, reutilizado en Campus |
| `sub_apps/*` | [Catálogo](/es/docs/client/campus-sub-apps/) |
| `toolkit/` | application / credentials / data |
| `packages/` | `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_virtual_cli` |

Mantén los imports mediante reexportaciones durante la migración.

## Integración con el servidor

- [x] Unificar `apiBaseUrl`
- [x] Separar Dio de Auth y de negocio para evitar ciclos
- [x] Extraer Forum / CourseReview
- [x] Separar domain y data de Auth
- [x] Actualizar desde el sitio sin el Dio de negocio
- [ ] Filtrar la generación OpenAPI por etiqueta
- [ ] Completar perfil y portada

## Plantilla

```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # Opcional
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
