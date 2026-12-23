---
title: "Autenticação e contas"
description: "JWT do Luotopia, sessão acadêmica e servidor de desenvolvimento"
sidebar:
  order: 8
  label: "Autenticação e contas"
---

Mantenha as duas identidades e suas credenciais separadas.

| | WHU | Luotopia |
|---|---|---|
| Código | `features/whu_auth/` | `features/luotopia_auth/` |
| Uso | Grade, notas, reservas, esportes e cartão | Comunidade, avaliações e APIs na nuvem |
| Armazenamento | Sessão e cookies locais | access + refresh token |
| Envio à API do Luotopia | Não | Bearer |

[Guia do usuário](/pt/docs/user/)

## JWT do Luotopia

1. `LuotopiaAuthRepository` gerencia login e cadastro via identity.
2. Guarda os tokens em armazenamento seguro (`core/security`).
3. `api_providers.dart` adiciona `Authorization: Bearer …`.
4. Após um 401, o interceptor chama `refreshSession`. Se funcionar, repete a solicitação. Se falhar, limpa a sessão.

`/api/v1/*` exige autenticação salvo exceções do servidor.

## Base URL

| Configuração | Valor |
|---|---|
| `AppConfig.apiBaseUrl` | `https://luotopia-api-prod.tsinbei.cn` ou `LUOTOPIA_API_URL` ao compilar |
| `customServerUrl` | Substitui só a API de negócio. Emulador `http://10.0.2.2:6262`, aparelho físico `http://<IP-LAN>:6262` |
| `AppConfig.siteBaseUrl` | `https://www.whu.sb` para atualizações, documentos legais e links |

Configurações → Desenvolvedor vem ativo em debug/profile. Em versões estáveis exige `developer.channel`.

## Segurança do Luotopia

`luotopia_auth` também gerencia chaves de acesso para login sem senha, segundo fator ou verificação reforçada, TOTP, códigos de recuperação MFA, encerramento de outras sessões, emissão e gestão de chaves e segredos de API e vínculo ou desvínculo do Ham OAuth2.

## WHU

`whu_auth` oferece login CAS nativo, TOTP, aparelhos confiáveis, serviços acadêmicos (datarepo) e encaminhamentos médicos por conta própria (zyfzzd). Pode renovar a sessão após muito tempo em segundo plano. Use `AppWebViewPage` para cookies e cabeçalhos.

> [!IMPORTANT]
> Nunca inclua cookies acadêmicos no corpo ou nos cabeçalhos REST do Luotopia para delegar consultas.

[Sessões WHU](/pt/docs/client/campus-whu-auth/) · [API](/pt/docs/client/api-integration/) · [Campus](/pt/docs/client/campus/) · [Migrações](/pt/docs/client/removed-and-migrated/)
