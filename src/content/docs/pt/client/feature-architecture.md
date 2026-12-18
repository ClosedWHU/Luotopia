---
title: "Arquitetura por recurso no Flutter"
description: "Camadas, organização e exceções de migração"
sidebar:
  order: 4
  label: "Convenções por recurso"
---

Convenções das fases 0 e 1 do plano interno de padronização.

## Estrutura prevista

```text
lib/
  app/                 # Rotas e estrutura global
  core/                # Cliente de API, configurações, l10n e tema
  features/
    <feature_name>/
      data/            # Repositórios, DTO e armazenamento local
      domain/          # Entidades, estado e lógica pura sem Dio, OpenAPI ou widgets
      presentation/    # pages, widgets, providers
  shared/              # UI e utilitários comuns
  toolkit/             # Execução de ferramentas de IA
    application/       # Catálogo, definições e execução
    credentials/       # Provedores de credenciais
    data/              # Adaptadores
    upstream/          # Integrações externas (apple_shortcuts)
```

## Regras

1. Coloque a lógica reutilizável em `features/<name>`, fora das páginas de `features/pages/...`.
2. `presentation` deve usar `data/*_repository.dart` sem escrever rotas de API diretamente.
3. `domain` não importa `package:dio`, `package:openapi` nem widgets do Flutter.
4. Para Auth ou solicitações anônimas use `luotopiaBaseDioProvider` (`core/api/luotopia_http.dart`). Para a API do app use `dioProvider` / OpenAPI (`core/api/api_providers.dart`). Para atualizações, documentos legais e links use `package:http` + `AppConfig.siteBaseUrl`.
5. Mantenha separados `apiBaseUrl` (aceita `customServerUrl`) e `siteBaseUrl`.
6. Procure manter cada página abaixo de 400 linhas. Extraia widgets ou notifiers.
7. Prefira [`showAppSnackBar*`](/pt/docs/client/components/).
8. Os adaptadores de `toolkit/data` podem reutilizar data e domain dos módulos. As páginas acessam por provedores de `toolkit/application`. Só a transferência ao caixa usa diretamente `toolkit/data/payment_checkout_vault.dart`. `packages/` contém o núcleo de agentes independente do Flutter.

## Migração

| Caminho | Estado |
|---|---|
| `features/forum`, `features/course_review`, `features/course_space` | Fórum, avaliações e disciplinas compartilhadas independentes |
| `features/social` | Seguidores, bloqueios e mensagens privadas |
| `features/account_center` | Contas e credenciais |
| `features/dining` | Independente com acesso mínimo em `sub_apps/dining` |
| `features/app_update`, `hot_update` | Independentes |
| `features/pages/ai` | Ainda em pages |
| `features/weather` | Independente, reutilizado no Campus |
| `sub_apps/*` | [Catálogo](/pt/docs/client/campus-sub-apps/) |
| `toolkit/` | application / credentials / data |
| `packages/` | `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge`, `luotopia_toolkit_virtual_cli` |

Preserve os imports por reexportação durante a migração.

## Integração com o servidor

- [x] Unificar `apiBaseUrl`
- [x] Separar Dio de Auth e de negócio para evitar ciclos
- [x] Extrair Forum / CourseReview
- [x] Separar domain e data de Auth
- [x] Atualizar pelo site sem o Dio de negócio
- [ ] Filtrar a geração OpenAPI por tag
- [ ] Concluir perfil e capa

## Modelo

```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # Opcional
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
