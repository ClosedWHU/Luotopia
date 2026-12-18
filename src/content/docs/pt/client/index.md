---
title: "Desenvolvimento do cliente"
description: "Documentação do cliente Flutter"
sidebar:
  order: 0
  label: "Visão geral"
---

O cliente multiplataforma fica em `app/` do monorepo e combina Flutter, Riverpod, Material 3 e go_router.

| Assunto | Documentação |
|---|---|
| Ambiente | [Preparação](/pt/docs/client/setup/) |
| Organização | [Arquitetura](/pt/docs/client/architecture/) · [Diretórios](/pt/docs/client/project-structure/) · [Módulos por recurso](/pt/docs/client/feature-architecture/) |
| UI | [Estado](/pt/docs/client/state-management/) · [Componentes](/pt/docs/client/components/) · [Plataformas](/pt/docs/client/multi-platform/) |
| API | [Autenticação](/pt/docs/client/auth/) · [Integração](/pt/docs/client/api-integration/) |
| Campus | [Desenvolvimento](/pt/docs/client/campus/) · [Acesso acadêmico](/pt/docs/client/campus-whu-auth/) · [Catálogo](/pt/docs/client/campus-sub-apps/) · [WebView](/pt/docs/client/webview/) |
| Funções | [Mapa de módulos](/pt/docs/client/features/) · [Atualizações](/pt/docs/client/updates/) · [Configuração remota](/pt/docs/client/cloud-control/) · [SDUI](/pt/docs/client/sdui/) |
| Manutenção | [Testes](/pt/docs/client/testing/) · [Migrações](/pt/docs/client/removed-and-migrated/) |

[Guia do usuário](/pt/docs/user/)

## Regras obrigatórias

- Material 3 com indicadores M3E e `showAppSnackBar*`.
- API do aplicativo com `Authorization: Bearer`, sem HMAC.
- A sessão acadêmica da WHU fica no aparelho (`whu_auth`).
- O cliente consulta o clima diretamente no provedor.
- Pacotes e scripts vêm do site oficial `www.whu.sb`. Não se usa `system/update`.

A documentação pública cobre contratos e limites de implementação. Omite segredos e detalhes de protocolos externos.
