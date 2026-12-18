---
title: "Preparar o ambiente"
description: "Instalação do Flutter, execução e conexão ao servidor"
sidebar:
  order: 1
  label: "Preparar o ambiente"
---

## Requisitos

Flutter 3.x / Dart 3.x, VS Code ou Android Studio e um emulador ou aparelho físico.

## Instalação e execução

> [!IMPORTANT]
> `lib/core/l10n/arb` é um submódulo de `ClosedWHU/Luotopia-i18n`. Para gerar as traduções com os arquivos ARB, use `git clone --recurse-submodules` ou execute depois `git submodule update --init`.

```bash
cd app
flutter pub get
flutter run
```

### Android

```bash
# Windows: apenas arm64 por padrão
build-release.bat
# Todas as ABIs: build-release.bat all
```

O script usa `--obfuscate` e separa os dados de depuração. O cache do Cargo/fjs em `.cargo-target` sobrevive ao `flutter clean`. Consulte `.gitignore`, `app/build-ios*.sh` e `msix_config` em `pubspec` para Windows.

### HarmonyOS NEXT

Use o SDK não oficial OH Flutter 3.35. Confira as restrições em `pubspec.yaml`, os scripts `tool/ohos/build.ps1` e `tool/ohos/env.ps1` e o guia `tool/ohos/BUILD.md`.

## Conectar o servidor

1. Inicie o servidor, por exemplo na porta **6262**.
2. O modo de desenvolvedor vem ativo em debug/profile. Em versões estáveis exige `developer.channel`.
3. Nas opções de desenvolvedor, unifique as portas de Auth e OpenAPI com a URL personalizada. Android emulado usa `http://10.0.2.2:6262`. Em um aparelho físico use `http://<IP-LAN-PC>:6262`.
4. Opcionalmente procure `:6262/health` na rede local.

Atualizações e links continuam usando `https://www.whu.sb`.

## Cliente OpenAPI

Em `app/`:

```powershell
pwsh tool/generate_openapi_client.ps1
```

1. `go run scripts/export_openapi.go` exporta `server/openapi.json`.
2. openapi-generator 7.23.0 (`app/openapitools.json`) regenera `lib/core/api_client` com `dart-dio` e built_value.
3. São executados `dart pub get`, `build_runner build`, `dart fix` e `dart format`.

Não edite o resultado. Versione `lib/` e exclua `.openapi-generator/`, `build/`, `.dart_tool/`, `doc/`, `test/`. Execute `dart analyze` antes de integrar. Consulte “OpenAPI contract” em `server/scripts/README.md`.

## Diagnóstico

| Problema | Verificar |
|---|---|
| iOS | `cd ios && pod install` |
| Conexão | Porta, firewall e mesma LAN |
| Loop 401 | Renovação, hora e chaves do servidor |
| Release | Betas e API do site oficial |

[Autenticação](/pt/docs/client/auth/) · [API](/pt/docs/client/api-integration/) · [Atualizações](/pt/docs/client/updates/) · [Guia do usuário](/pt/docs/user/)
