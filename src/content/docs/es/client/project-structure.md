---
title: "Estructura de directorios"
description: "Responsabilidades de app/, capas de app/lib y dependencias"
sidebar:
  order: 3
  label: "Directorios"
---

Consulta las convenciones en `app/lib/README.md`.

## app/lib/

```text
app/lib/
├── main.dart
├── app/              # Inicio, rutas, shell e integración
├── core/             # Infraestructura común
├── features/         # Módulos por función
├── shared/           # Modelos e interfaz compartidos
└── toolkit/          # Herramientas del agente de IA (application / credentials / data / upstream)
```

`toolkit/data/` contiene adaptadores como `payment_checkout_vault.dart`, `water_electric_adapters.dart` y `school_net_adapters.dart`. `toolkit/application/` define herramientas y catálogo, `toolkit/credentials/` provee credenciales y `toolkit/upstream/` integra sistemas como `apple_shortcuts/`.

## app/

| Directorio | Uso | Restricciones |
|---|---|---|
| `lib/` | Código de la app | — |
| `test/`, `integration_test/` | Pruebas unitarias, de widgets e integración | La estructura difiere de `lib/`. Consulta `app/DEVELOPMENT.md`. |
| `tool/` | Scripts locales de compilación, generación, preparación, parches y validación | `tool/ohos/` (HarmonyOS), `tool/luotopia_lints/` (lint), `tool/reference/` (binarios), `tool/oneoff/` (scripts puntuales ignorados salvo README) |
| `scripts/` | CI, cobertura, limpieza del runner y preparación de Windows | Antes de mover, actualiza `app/.github/workflows/pr-ci.yml` y `app-release.yml` del sitio oficial. |
| `packaging/` | Plantillas y scripts de distribución `winget/`, `scoop/`, `aur/`, `linux/` (deb, AppImage, Flatpak, .desktop) | Conserva las plantillas declarativas fuera de `tool/`. Referencias: `app-release.yml`, `test/app/aur_packaging_test.dart`, `packaging/aur/render.sh`, `packaging/README.md`. |
| `fastlane/` | Firma Match y publicación Apple (`apple_build`, `apple_upload`, `apple_distribute`, `apple_status`) | `bundle exec fastlane <lane>` espera la ruta convencional. En `fastlane/lib/apple_release.rb`, `ROOT` sube dos niveles desde `__dir__`. Consulta `fastlane/README.md`. |
| `native/` | Rust (`key_obfuscator`) | `tool/build_key_obfuscator.*` precompila por plataforma |
| `packages/` | `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_core`, `luotopia_toolkit_virtual_cli` | Dependencias por ruta en `pubspec.yaml` |
| `assets/` | Recursos y valores locales en `assets/config/feature_defaults.json` | Validación con `tool/check_sub_app_gates.*` y pre-commit |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | Proyectos nativos | `ohos/README.md` |
| `.github/` | `flutter-ci`, `pr-ci`, `prebuilt-natives-trigger`, `semgrep-reaper` | La publicación de Apple y escritorio se gestiona desde el repositorio web |
| `.githooks/` | `pre-commit` verifica opciones y ejecuta `dart fix` + `dart format` sobre archivos preparados | `tool/bootstrap_workspace.*` configura `core.hooksPath`. CI repite las comprobaciones. |
| `docs/` | Referencias locales de relay y widgets | Independiente de `../docs` |

Para traducir, modifica y confirma por separado el submódulo `lib/core/l10n/arb` ([Luotopia-i18n](https://github.com/ClosedWHU/Luotopia-i18n), Weblate). Ejecuta `tool/flutter_l10n.sh` (`flutter gen-l10n`) para regenerar `lib/core/l10n/generated/`.

Configuración raíz: `pubspec.yaml` (dependencias y `msix_config`), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, `Gemfile` + `.ruby-version` (fastlane / CocoaPods), `.gitmodules`, `.gitattributes` (`* text=auto eol=lf`).

## core/

Temas, l10n, almacenamiento, red, configuración, plataformas e iconos semánticos como `AppIcons`. Deja las reglas de horarios, actividades y UI privada en sus módulos.

## features/

| Área | Uso |
|---|---|
| `features/pages/` | home, list, campus, settings, ai, weather |
| `features/luotopia_auth/` | Cuenta de Luotopia |
| `features/whu_auth/` | Autenticación WHU |
| `features/weather/` | Tiempo directo del proveedor |
| `features/campus_bus/` | Datos y tarjeta del autobús |
| `features/app_update/` | Versiones mediante Pages Function |
| `features/hot_update/` | Scripts, manifiesto y Ed25519 |
| `features/forum/`, `course_review/`, `course_space/`, `social/`, `dining/` | Módulos independientes |
| `features/account_center/` | Adaptadores de credenciales |
| `features/ecard_paycode/` | Código de pago |

Crea `presentation`, `domain` y `data` solo cuando hagan falta. En `features/pages/campus/sub_apps/<id>/` cada carpeta corresponde a un acceso de Campus.

## shared/

Entidades, contratos de repositorios, objetos de valor y componentes reutilizables. Excluye el arranque y Scaffold de páginas completas.

## Dependencias

```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

`domain` no depende de `presentation` ni de `data`. Evita el acoplamiento entre módulos mediante `shared/`.

## Rutas

Constantes en `app/lib/app/router/app_route_paths.dart`. Registra las rutas secundarias por separado en `campus_*_routes` y `settings_*_routes`.

[Arquitectura](/es/docs/client/architecture/) · [Módulos](/es/docs/client/features/)
