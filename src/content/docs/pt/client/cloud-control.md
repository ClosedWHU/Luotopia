---
title: "Configuração remota"
description: "Controles de serviços e parâmetros de core/cloud_control"
sidebar:
  order: 18
  label: "Configuração remota"
---

`core/cloud_control/` permite mudar recursos e parâmetros sem publicar outra versão. Prioridade: `user_id` > `role` > valor padrão. `role` aceita códigos simples como `admin` (grupo `permission`) ou com grupo explícito como `beta:cohort_a`.

## Código

- `lib/core/cloud_control/`: `cloud_control_api.dart`, `cloud_control_controller.dart`, `cloud_control_cache.dart`, `cloud_control_keys.dart`, `cloud_control_models.dart`, `cloud_control_defaults.dart`, `cloud_control_platform.dart`, `cloud_control_providers.dart`. Veja `core/cloud_control/README.md`.
- `lib/core/config/sub_app_config.dart`: atalhos e recursos via `subAppConfigProvider`.
- Painel: `features/admin/presentation/cloud_control/`.

## Chaves

| Chave | Uso |
|---|---|
| `subapp.*` | Atalhos do Campus (`subapp.bus`, `subapp.dining`, `subapp.ebike`, `subapp.courseSharing`) |
| `courseSharing.*` | Exemplo de recursos e parâmetros |
| `developer.channel` | Ferramentas de desenvolvimento em versões estáveis. Desativadas por padrão. A concessão por usuário ou função dispensa acesso de administrador. |

Se o servidor falhar, são usados valores locais de `_defaults.dart`. Consulte `subAppEnabledProvider(<id>)` com `SubAppIds.*` para decidir se um atalho aparece. Em ohos confira também `*Safe`.

[Plataformas](/pt/docs/client/multi-platform/) · [Módulos](/pt/docs/client/features/) · [Campus](/pt/docs/client/campus/)
