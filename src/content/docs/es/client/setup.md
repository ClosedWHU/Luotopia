---
title: "Preparar el entorno"
description: "Instalación de Flutter, ejecución y conexión al servidor"
sidebar:
  order: 1
  label: "Preparar el entorno"
---

## Requisitos

Flutter 3.x / Dart 3.x, VS Code o Android Studio y un emulador o dispositivo físico.

## Instalación y ejecución

> [!IMPORTANT]
> `lib/core/l10n/arb` es un submódulo de `ClosedWHU/Luotopia-i18n`. Para generar las traducciones con los archivos ARB, usa `git clone --recurse-submodules` o ejecuta después `git submodule update --init`.

```bash
cd app
flutter pub get
flutter run
```

### Android

```bash
# Windows: solo arm64 por defecto
build-release.bat
# Todas las ABI: build-release.bat all
```

El script usa `--obfuscate` y separa los datos de depuración. La caché de Cargo/fjs en `.cargo-target` sobrevive a `flutter clean`. Consulta `.gitignore`, `app/build-ios*.sh` y `msix_config` en `pubspec` para Windows.

### HarmonyOS NEXT

Usa el SDK no oficial OH Flutter 3.35. Revisa las restricciones en `pubspec.yaml`, los scripts `tool/ohos/build.ps1` y `tool/ohos/env.ps1` y la guía `tool/ohos/BUILD.md`.

## Conectar el servidor

1. Inicia el servidor, por ejemplo en el puerto **6262**.
2. El modo de desarrollo se activa por defecto en debug/profile. En versiones estables requiere `developer.channel`.
3. En los ajustes de desarrollo, unifica los puertos de Auth y OpenAPI con la URL personalizada. Android emulado usa `http://10.0.2.2:6262`. En un dispositivo físico usa `http://<IP-LAN-PC>:6262`.
4. Opcionalmente busca `:6262/health` en la red local.

Actualizaciones y enlaces siguen usando `https://www.whu.sb`.

## Cliente OpenAPI

Desde `app/`:

```powershell
pwsh tool/generate_openapi_client.ps1
```

1. `go run scripts/export_openapi.go` exporta `server/openapi.json`.
2. openapi-generator 7.23.0 (`app/openapitools.json`) regenera `lib/core/api_client` con `dart-dio` y built_value.
3. Se ejecutan `dart pub get`, `build_runner build`, `dart fix` y `dart format`.

No edites el resultado. Guarda `lib/` y excluye `.openapi-generator/`, `build/`, `.dart_tool/`, `doc/`, `test/`. Ejecuta `dart analyze` antes de integrar. Consulta “OpenAPI contract” en `server/scripts/README.md`.

## Diagnóstico

| Problema | Comprobar |
|---|---|
| iOS | `cd ios && pod install` |
| Conexión | Puerto, cortafuegos y LAN compartida |
| Bucle 401 | Renovación, hora y claves del servidor |
| Release | Betas y API del sitio oficial |

[Autenticación](/es/docs/client/auth/) · [API](/es/docs/client/api-integration/) · [Actualizaciones](/es/docs/client/updates/) · [Guía de uso](/es/docs/user/)
