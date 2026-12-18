---
title: "Estrutura de diretórios"
description: "Responsabilidades de app/, camadas de app/lib e dependências"
sidebar:
  order: 3
  label: "Diretórios"
---

Consulte as convenções em `app/lib/README.md`.

## app/lib/

```text
app/lib/
├── main.dart
├── app/              # Início, rotas, shell e integração
├── core/             # Infraestrutura comum
├── features/         # Módulos por recurso
├── shared/           # Modelos e interface compartilhados
└── toolkit/          # Ferramentas do agente de IA (application / credentials / data / upstream)
```

`toolkit/data/` contém adaptadores como `payment_checkout_vault.dart`, `water_electric_adapters.dart` e `school_net_adapters.dart`. `toolkit/application/` define ferramentas e catálogo, `toolkit/credentials/` fornece credenciais e `toolkit/upstream/` integra sistemas como `apple_shortcuts/`.

## app/

| Diretório | Uso | Restrições |
|---|---|---|
| `lib/` | Código do app | — |
| `test/`, `integration_test/` | Testes unitários, de widgets e integração | A estrutura difere de `lib/`. Veja `app/DEVELOPMENT.md`. |
| `tool/` | Scripts locais de compilação, geração, preparação, correções e validação | `tool/ohos/` (HarmonyOS), `tool/luotopia_lints/` (lint), `tool/reference/` (binários), `tool/oneoff/` (scripts avulsos ignorados exceto README) |
| `scripts/` | CI, cobertura, limpeza do runner e preparação do Windows | Antes de mover, atualize `app/.github/workflows/pr-ci.yml` e `app-release.yml` do site oficial. |
| `packaging/` | Modelos e scripts de distribuição `winget/`, `scoop/`, `aur/`, `linux/` (deb, AppImage, Flatpak, .desktop) | Mantenha os modelos declarativos fora de `tool/`. Referências: `app-release.yml`, `test/app/aur_packaging_test.dart`, `packaging/aur/render.sh`, `packaging/README.md`. |
| `fastlane/` | Assinatura Match e publicação Apple (`apple_build`, `apple_upload`, `apple_distribute`, `apple_status`) | `bundle exec fastlane <lane>` espera o caminho convencional. Em `fastlane/lib/apple_release.rb`, `ROOT` sobe dois níveis desde `__dir__`. Veja `fastlane/README.md`. |
| `native/` | Rust (`key_obfuscator`) | `tool/build_key_obfuscator.*` pré-compila por plataforma |
| `packages/` | `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_core`, `luotopia_toolkit_virtual_cli` | Dependências por caminho em `pubspec.yaml` |
| `assets/` | Recursos e valores locais em `assets/config/feature_defaults.json` | Validação com `tool/check_sub_app_gates.*` e pre-commit |
| `android/`, `ios/`, `macos/`, `windows/`, `linux/`, `ohos/` | Projetos nativos | `ohos/README.md` |
| `.github/` | `flutter-ci`, `pr-ci`, `prebuilt-natives-trigger`, `semgrep-reaper` | A publicação da Apple e do desktop fica no repositório web |
| `.githooks/` | `pre-commit` verifica opções e executa `dart fix` + `dart format` nos arquivos preparados | `tool/bootstrap_workspace.*` configura `core.hooksPath`. CI repete as verificações. |
| `docs/` | Referências locais de relay e widgets | Independente de `../docs` |

Para traduzir, altere e faça commit separado do submódulo `lib/core/l10n/arb` ([Luotopia-i18n](https://github.com/ClosedWHU/Luotopia-i18n), Weblate). Execute `tool/flutter_l10n.sh` (`flutter gen-l10n`) para regenerar `lib/core/l10n/generated/`.

Configuração raiz: `pubspec.yaml` (dependências e `msix_config`), `l10n.yaml`, `analysis_options.yaml`, `cargokit_options.yaml`, `Gemfile` + `.ruby-version` (fastlane / CocoaPods), `.gitmodules`, `.gitattributes` (`* text=auto eol=lf`).

## core/

Temas, l10n, armazenamento, rede, configuração, plataformas e ícones semânticos como `AppIcons`. Deixe as regras de grades, atividades e UI privada nos módulos correspondentes.

## features/

| Área | Uso |
|---|---|
| `features/pages/` | home, list, campus, settings, ai, weather |
| `features/luotopia_auth/` | Conta do Luotopia |
| `features/whu_auth/` | Autenticação WHU |
| `features/weather/` | Clima direto do provedor |
| `features/campus_bus/` | Dados e cartão do ônibus |
| `features/app_update/` | Versões via Pages Function |
| `features/hot_update/` | Scripts, manifesto e Ed25519 |
| `features/forum/`, `course_review/`, `course_space/`, `social/`, `dining/` | Módulos independentes |
| `features/account_center/` | Adaptadores de credenciais |
| `features/ecard_paycode/` | Código de pagamento |

Crie `presentation`, `domain` e `data` só quando necessário. Em `features/pages/campus/sub_apps/<id>/` cada pasta corresponde a um atalho do Campus.

## shared/

Entidades, contratos de repositórios, objetos de valor e componentes reutilizáveis. Exclua inicialização e Scaffold de páginas completas.

## Dependências

```text
presentation  →  domain
data          →  domain
app           →  features / core / shared
```

`domain` não depende de `presentation` nem de `data`. Evite o acoplamento entre módulos via `shared/`.

## Rotas

Constantes em `app/lib/app/router/app_route_paths.dart`. Registre as sub-rotas separadamente em `campus_*_routes` e `settings_*_routes`.

[Arquitetura](/pt/docs/client/architecture/) · [Módulos](/pt/docs/client/features/)
