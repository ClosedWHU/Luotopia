---
title: "Arquitetura geral"
description: "Organização por recurso, MVVM e Riverpod"
sidebar:
  order: 2
  label: "Arquitetura geral"
---

O cliente agrupa o código por recurso e usa MVVM leve com Riverpod.

## Camadas

| Camada | Responsabilidade |
|---|---|
| `presentation` | Telas, widgets e ViewModel/Notifier para o estado da interface |
| `domain` | Entidades, regras e interfaces de repositórios independentes da UI do Flutter |
| `data` | DTO, conversões e repositórios locais ou de rede |

`app/` integra a inicialização, as rotas e a estrutura global. Veja [Diretórios](/pt/docs/client/project-structure/).

```mermaid
flowchart TB
  UI[presentation / pages]
  VM[Notifier / ViewModel]
  DOM[domain]
  DATA[data]
  CORE[core]
  UI --> VM
  VM --> DOM
  DATA --> DOM
  VM --> DATA
  UI --> CORE
```

## Estado

Use `Notifier` / `AsyncNotifier` com `autoDispose`, `Provider` / `NotifierProvider` para injeção, `ref.read` para leituras pontuais e `ref.watch` para observar durante a construção da UI. [Riverpod](/pt/docs/client/state-management/)

## Rede

Dio em `core/api/api_providers.dart`, OpenAPI em `core/api_client`, Bearer com renovação após 401. Para o site oficial e Pages Functions use `http` + `AppConfig.siteBaseUrl`.

[API](/pt/docs/client/api-integration/) · [Autenticação](/pt/docs/client/auth/) · [Atualizações](/pt/docs/client/updates/)

## UI

Material 3 com componentes M3E. Guarde os widgets em `shared` ou no módulo correspondente. Use `showAppSnackBar*` / `rootScaffoldMessengerKey`.

[Componentes](/pt/docs/client/components/) · [Convenções](/pt/docs/client/feature-architecture/) · [Módulos](/pt/docs/client/features/) · [Campus](/pt/docs/client/campus/) · `app/lib/README.md`
