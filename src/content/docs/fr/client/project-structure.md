---
title: "Arborescence"
description: "Dossiers, responsabilités et dépendances"
sidebar:
  order: 3
  label: "Arborescence"
---

## app/lib/
Voir `app/lib/README.md`. `main.dart` lance l’application. `app/` assure démarrage, routage et structure globale. `core/` contient l’infrastructure, `features/` les fonctionnalités, `shared/` les modèles et widgets communs et `toolkit/` les outils de l’agent.

`toolkit/data/` contient `payment_checkout_vault.dart`, `water_electric_adapters.dart` et `school_net_adapters.dart`. Utilisez `application/` pour le catalogue, `credentials/` pour les fournisseurs et `upstream/` pour les intégrations comme `apple_shortcuts/`.

## app/
| Dossier | Rôle et contraintes |
|---|---|
| `test/`, `integration_test/` | Tests unitaires, de widgets et d’intégration. Voir les différences avec lib dans `app/DEVELOPMENT.md`. |
| `tool/` | Compilation locale, génération, environnement, correctifs et contrôles. Inclut `ohos/`, `luotopia_lints/`, `reference/` et les scripts ignorés de `oneoff/`. |
| `scripts/` | Couverture CI, nettoyage et préparation Windows. Ajustez `pr-ci.yml` et `app-release.yml` du site avant déplacement. |
| `packaging/` | Modèles Winget, Scoop, AUR et Linux (deb, AppImage, Flatpak, .desktop). Vérifiez publication, `test/app/aur_packaging_test.dart` et `packaging/aur/render.sh`. |
| `fastlane/` | Signature Match et `apple_build`, `apple_upload`, `apple_distribute`, `apple_status`. Gardez le chemin standard pour `bundle exec fastlane <lane>`. `lib/apple_release.rb` calcule ROOT deux niveaux au-dessus de `__dir__`. |
| `native/` | `key_obfuscator` Rust compilé via `tool/build_key_obfuscator.*` |
| `packages/` | Dépendances locales de pubspec, voir [conventions](/fr/docs/client/feature-architecture/) |
| `assets/` | Ressources dont `assets/config/feature_defaults.json`, vérifié par `tool/check_sub_app_gates.*` et pre-commit |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | Projets natifs, voir `ohos/README.md` |
| `.github/` | flutter-ci, pr-ci, prebuilt-natives-trigger, semgrep-reaper. Les publications relèvent du dépôt du site. |
| `.githooks/` | `tool/bootstrap_workspace.*` définit `core.hooksPath`. Avant validation, vérification des accès puis dart fix et format sur les fichiers Dart indexés. La CI répète les contrôles. |
| `docs/` | Notes internes sur le relais et les widgets, distinctes du site |

Validez séparément les changements du [sous-module Weblate](https://github.com/ClosedWHU/Luotopia-i18n) dans `lib/core/l10n/arb`. Lancez `tool/flutter_l10n.sh` (`flutter gen-l10n`) pour `lib/core/l10n/generated/`. À la racine figurent `pubspec.yaml` (MSIX), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, Gemfile, .ruby-version, .gitmodules et .gitattributes (LF).

## Dépendances
```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

Gardez thèmes, langues, stockage, réseau, configuration, plateformes et AppIcons dans core. Les règles métier et interfaces privées relèvent des [fonctionnalités](/fr/docs/client/features/). Partagez entités, contrats et composants dans shared, sans démarrage ni structure de page. Domain reste indépendant de data et presentation.

## Routes
`app/lib/app/router/app_route_paths.dart` définit les chemins. Enregistrez les routes du campus et des paramètres dans `campus_*_routes` et `settings_*_routes`.
