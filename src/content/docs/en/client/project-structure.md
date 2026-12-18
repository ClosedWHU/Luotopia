---
title: "Project structure"
description: "Directories, responsibilities and dependencies"
sidebar:
  order: 3
  label: "Project structure"
---

## app/lib/
See `app/lib/README.md`. `main.dart` starts the app. `app/` owns startup, routing and the shell. `core/` holds infrastructure, `features/` groups functionality, `shared/` provides common models and widgets and `toolkit/` runs agent tools.

`toolkit/data/` includes `payment_checkout_vault.dart`, `water_electric_adapters.dart` and `school_net_adapters.dart`. Use `application/` for the catalog, `credentials/` for providers and `upstream/` for host integrations such as `apple_shortcuts/`.

## app/
| Directory | Role and constraints |
|---|---|
| `test/`, `integration_test/` | Unit, widget and integration tests. See `app/DEVELOPMENT.md` for layout differences from lib. |
| `tool/` | Local builds, generation, environment setup, patches and checks. Includes `ohos/`, `luotopia_lints/`, `reference/` and ignored `oneoff/` scripts. |
| `scripts/` | CI coverage, disk cleanup and Windows staging. Update `pr-ci.yml` and website `app-release.yml` before moving paths. |
| `packaging/` | Winget, Scoop, AUR and Linux templates (deb, AppImage, Flatpak, .desktop). Check release workflow, `test/app/aur_packaging_test.dart` and `packaging/aur/render.sh`. |
| `fastlane/` | Match signing and `apple_build`, `apple_upload`, `apple_distribute`, `apple_status`. Keep the standard path for `bundle exec fastlane <lane>`. `lib/apple_release.rb` resolves ROOT two levels above `__dir__`. |
| `native/` | Rust `key_obfuscator` built by `tool/build_key_obfuscator.*` |
| `packages/` | Local path dependencies in pubspec, see [feature conventions](/en/docs/client/feature-architecture/) |
| `assets/` | Runtime files including `assets/config/feature_defaults.json`, checked by `tool/check_sub_app_gates.*` and pre-commit |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | Native projects, see `ohos/README.md` |
| `.github/` | flutter-ci, pr-ci, prebuilt-natives-trigger, semgrep-reaper. Releases live in the website repository. |
| `.githooks/` | `tool/bootstrap_workspace.*` sets `core.hooksPath`. Pre-commit checks gates and runs dart fix and format on staged Dart files. CI repeats checks. |
| `docs/` | Internal relay and widget notes, separate from this site |

Commit changes to the [Weblate submodule](https://github.com/ClosedWHU/Luotopia-i18n) in `lib/core/l10n/arb` separately. Run `tool/flutter_l10n.sh` (`flutter gen-l10n`) for `lib/core/l10n/generated/`. Root settings include `pubspec.yaml` (MSIX), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, Gemfile, .ruby-version, .gitmodules and .gitattributes (LF).

## Dependencies
```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

Keep theme, localization, storage, networking, configuration, platforms and AppIcons in core. Keep business rules and private UI in [features](/en/docs/client/features/). Share entities, repository contracts and reusable components in shared, keeping startup and page scaffolds elsewhere. Domain must remain independent of data and presentation.

## Routes
`app/lib/app/router/app_route_paths.dart` defines paths. Register campus and settings routes in `campus_*_routes` and `settings_*_routes`.
