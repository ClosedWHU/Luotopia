---
title: "Environnement de développement"
description: "Lancer Flutter et connecter le serveur"
sidebar:
  order: 1
  label: "Environnement de développement"
---

## Prérequis
Utilisez Flutter 3.x, Dart 3.x, VS Code ou Android Studio et un émulateur ou appareil.

> [!IMPORTANT]
> `lib/core/l10n/arb` correspond au sous-module `ClosedWHU/Luotopia-i18n`. Utilisez `git clone --recurse-submodules` ou lancez `git submodule update --init` après clonage pour obtenir les fichiers ARB.

```bash
cd app
flutter pub get
flutter run
```

## Publications
Sous Windows, lancez `build-release.bat` pour Android arm64 ou `build-release.bat all` pour toutes les ABI. Le script utilise `--obfuscate` et sépare les symboles de débogage. Le dossier ignoré `.cargo-target` préserve le cache Cargo/fjs après `flutter clean`. Voir `app/build-ios*.sh` et `msix_config` dans pubspec pour iOS et Windows.

HarmonyOS NEXT utilise le SDK non officiel OH Flutter 3.35. Consultez les contraintes de `pubspec.yaml`, les scripts `tool/ohos/build.ps1` et `tool/ohos/env.ps1` et le guide `tool/ohos/BUILD.md`.

## Serveur
1. Démarrez le serveur, par exemple sur le port 6262. Le mode développeur est actif en debug/profile. En version stable, il faut le droit `developer.channel`.
2. Dans les paramètres de développement, unifiez les URL Auth et OpenAPI qui peuvent différer. Utilisez `http://10.0.2.2:6262` sur émulateur ou `http://<IP-LAN>:6262` sur appareil. Vérifiez éventuellement `:6262/health`. Versions, scripts et liens utilisent toujours `https://www.whu.sb`.

## OpenAPI
Depuis `app/`, exécutez la commande suivante.

```powershell
pwsh tool/generate_openapi_client.ps1
```

Le script lance `go run scripts/export_openapi.go` pour exporter `server/openapi.json`, régénère `lib/core/api_client` avec dart-dio et built_value (7.23.0 dans `app/openapitools.json`), puis lance `dart pub get`, `build_runner build`, `dart fix` et `dart format`. Exécutez `dart analyze` avant utilisation. Versionnez les sources générées de lib sans modification manuelle. Ignorez métadonnées du générateur, compilations, .dart_tool, documentation et tests. Voir `server/scripts/README.md`.

## Dépannage
Pour les dépendances iOS, lancez `cd ios && pod install`. Vérifiez port, pare-feu et réseau local. Pour les 401 répétés, contrôlez renouvellement, horloge et clés serveur. Pour les versions, vérifiez les [préversions et l’API du site](/fr/docs/client/updates/).
