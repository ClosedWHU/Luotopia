---
title: "Desenvolvimento do Campus"
description: "Aplicativos, whu_auth e WebView"
sidebar:
  order: 10
  label: "Campus"
---

A página principal fica em `features/pages/campus/`. Cada diretório de primeiro nível corresponde a um aplicativo específico e inclui seus processos auxiliares.

```text
lib/features/pages/campus/sub_apps/<nome>/
```

[Catálogo](/pt/docs/client/campus-sub-apps/) · [Sessões WHU](/pt/docs/client/campus-whu-auth/) · [WebView](/pt/docs/client/webview/)

## Ordem de desenvolvimento

1. Determine se há alterações remotas ou só consultas.
2. Confira e renove a sessão com `whu_auth`.
3. Solicite e converta dados em `data`.
4. Distinga carregamento, vazio, erro e ausência de sessão.
5. Integre rota e atalho juntos.

## Responsabilidades

| Função | Cliente | Servidor |
|---|---|---|
| Grade individual | Conexão direta | Sem cookies |
| Salas e dados básicos | UI + API opcional | `campus/*` |
| Cartão, assentos e esportes | Sessão local e WebView | Sem guardar senhas |
| Avaliações | Sincronização mínima de notas | identity / course_review |
| Ônibus | `CampusBusCard` + preferências | Sem servidor de negócio |
| Instalador e scripts | `www.whu.sb` | Fora de `system` |

## Cartão de ônibus

`campus_page.dart`:

```text
showBusPreview = layout.showBusPreviewCard
```

- `true`: mostra o cartão e adiciona `bus` a `excludedAppIds`.
- `false`: só aparece o ícone, exceto se constar em `hiddenAppIds`.

Não condicione o cartão ao login. O controle deve funcionar mesmo sem sessão ativa. Posicione-o abaixo do clima e do ônibus e acima da barra de edição.

[Autenticação](/pt/docs/client/auth/) · [Módulos](/pt/docs/client/features/) · [Guia do usuário](/pt/docs/user/)
