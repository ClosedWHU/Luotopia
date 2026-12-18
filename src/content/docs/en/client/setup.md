---
title: "Development setup"
description: "Run Flutter and connect to the backend"
sidebar:
  order: 1
  label: "Development setup"
---

## Requirements
Use Flutter 3.x, Dart 3.x, VS Code or Android Studio and an emulator or device.

> [!IMPORTANT]
> `lib/core/l10n/arb` is the `ClosedWHU/Luotopia-i18n` submodule. Use `git clone --recurse-submodules` or run `git submodule update --init` after cloning to include ARB files.

```bash
cd app
flutter pub get
flutter run
```

## Releases
On Windows run `build-release.bat` for Android arm64 or `build-release.bat all` for all ABIs. The script uses `--obfuscate` and split debug information. The ignored `.cargo-target` keeps Cargo/fjs caches across `flutter clean`. Check `app/build-ios*.sh` and `msix_config` in pubspec for iOS and Windows.

HarmonyOS NEXT uses unofficial OH Flutter 3.35. Check constraints in `pubspec.yaml`, scripts `tool/ohos/build.ps1` and `tool/ohos/env.ps1`, and `tool/ohos/BUILD.md`.

## Backend
1. Start the backend, for example on port 6262. Developer mode is on in debug/profile. Stable requires the `developer.channel` grant.
2. In developer settings set one URL for Auth and OpenAPI, whose defaults may differ. Use `http://10.0.2.2:6262` on the emulator or `http://<LAN-IP>:6262` on hardware. Optionally check `:6262/health`. Updates, parsers and links still use `https://www.whu.sb`.

## OpenAPI
Run from `app/`.

```powershell
pwsh tool/generate_openapi_client.ps1
```

The script runs `go run scripts/export_openapi.go` to export `server/openapi.json`, regenerates `lib/core/api_client` with dart-dio and built_value (7.23.0 pinned in `app/openapitools.json`), then runs `dart pub get`, `build_runner build`, `dart fix` and `dart format`. Run `dart analyze` before use. Commit generated lib sources without manual edits. Ignore generator metadata, builds, .dart_tool, docs and tests. See `server/scripts/README.md`.

## Troubleshooting
For iOS dependencies run `cd ios && pod install`. Check port, firewall and LAN for connectivity. For repeated 401s check refresh, clock and server keys. For failed release checks inspect [prereleases and the website API](/en/docs/client/updates/).
