---
title: "Recursos removidos e migrações"
description: "Protocolos, caminhos e comportamentos obsoletos do cliente"
sidebar:
  order: 17
  label: "Migrações"
---

## HMAC global

| Antes | Agora |
|---|---|
| `X-Api-Sign`, `X-Api-Ts`, `api_secret` global | HTTPS + `Authorization: Bearer <token>` |

O cliente não assina mais o corpo das solicitações com HMAC global. As credenciais de usuário `X-Api-Key` e `X-Api-Secret` servem para integrações com permissões limitadas.

## Campus

A importação de aulas e outras telas ficam em `features/pages/campus/sub_apps/`. Veja [os caminhos migrados](/pt/docs/client/campus-sub-apps/#migração-de-caminhos). Use `sub_apps/timetable/course_import/`. Não recrie `sub_apps/course_import/`.

## Canal de atualizações

As compilações release e stable também podem receber betas. Só `receivePrereleaseUpdates` controla isso e vem ativado. Veja [Atualizações](/pt/docs/client/updates/).

## Evite

- APIs, opções de depuração ou nomes internos da ponte WebView sem documentação.
- Enviar cookies da WHU à API do Luotopia.
- Importar caminhos antigos mesmo que ainda haja reexportações.

[Autenticação](/pt/docs/client/auth/) · [API](/pt/docs/client/api-integration/)
