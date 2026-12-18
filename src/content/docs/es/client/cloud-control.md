---
title: "Configuración remota"
description: "Interruptores de servicios y parámetros de core/cloud_control"
sidebar:
  order: 18
  label: "Configuración remota"
---

`core/cloud_control/` permite cambiar funciones y parámetros sin publicar otra versión. Prioridad: `user_id` > `role` > valor predeterminado. `role` admite códigos simples como `admin` (grupo `permission`) o con grupo explícito como `beta:cohort_a`.

## Código

- `lib/core/cloud_control/`: `cloud_control_api.dart`, `cloud_control_controller.dart`, `cloud_control_cache.dart`, `cloud_control_keys.dart`, `cloud_control_models.dart`, `cloud_control_defaults.dart`, `cloud_control_platform.dart`, `cloud_control_providers.dart`. Consulta `core/cloud_control/README.md`.
- `lib/core/config/sub_app_config.dart`: accesos y capacidades mediante `subAppConfigProvider`.
- Panel: `features/admin/presentation/cloud_control/`.

## Claves

| Clave | Uso |
|---|---|
| `subapp.*` | Accesos de Campus (`subapp.bus`, `subapp.dining`, `subapp.ebike`, `subapp.courseSharing`) |
| `courseSharing.*` | Ejemplo de funciones y parámetros |
| `developer.channel` | Herramientas de desarrollo en versiones estables. Desactivadas por defecto. Se conceden por usuario o rol sin dar permisos de administrador. |

Si falla el servidor, se usan valores locales de `_defaults.dart`. Consulta `subAppEnabledProvider(<id>)` con `SubAppIds.*` para decidir si se muestra un acceso. En ohos revisa también `*Safe`.

[Plataformas](/es/docs/client/multi-platform/) · [Módulos](/es/docs/client/features/) · [Campus](/es/docs/client/campus/)
