---
title: "Integração de API"
description: "Dio, Bearer JWT e customServerUrl"
sidebar:
  order: 9
  label: "Integração de API"
---

## Convenções

| Item | Implementação |
|---|---|
| Dio | `core/api/api_providers.dart` |
| OpenAPI | `core/api_client/` e `packages/luotopia_course_api` para disciplinas compartilhadas |
| Login | `features/luotopia_auth/` |
| Autorização | `Authorization: Bearer <token>` |
| Identidade | `luotopiaClientIdentityInterceptor` adiciona `X-App-Version` (`1.4.0+42`), `X-App-Platform` (android/ios/…) e User-Agent com versão |
| DPoP (RFC 9449) | `core/api/dpop_interceptor.dart` assina com a chave do aparelho. O login ou a renovação vinculam o token a `cnf.jkt`. Cada solicitação posterior comprova a posse. Clientes antigos sem chave usam Bearer. |
| 401 | Renovar e repetir |
| 426 | `UpgradeGateInterceptor` → `AppUpgradeGate.onUpgradeRequired` → diálogo obrigatório de atualização |
| Deprecation/Sunset | `onDeprecated` avisa no máximo uma vez por semana conforme a data limite |
| Servidor personalizado | `customServerUrl` |
| Assinatura | Sem HMAC na API de negócio. Alguns serviços externos, como reservas de assentos, têm HMAC próprio. |
| Site oficial | `package:http` para atualizações e links |

`AltchaInterceptor` (`core/api/altcha_interceptor.dart`) resolve o desafio e anexa a prova `X-Altcha` em `luotopiaBaseDioProvider` e no Dio de negócio para login, cadastro e códigos por e-mail. Essa prova verifica a interação humana.

`core/api/upgrade_gate.dart` observa 426 e `Deprecation`. `AppUpdateStartupTask` instala `features/app_update/presentation/upgrade_gate_binding.dart`. A verificação de versões e o instalador são reutilizados. A API do site oficial continua disponível durante um 426.

## Base URL

Separe o Dio de negócio de `siteBaseUrl`. [Autenticação](/pt/docs/client/auth/#base-url)

```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → tentar novamente
```

## Segurança e integração

Use HTTPS em produção, JWT de usuário e autorização no servidor. Restrinja os cookies acadêmicos a `whu_auth`.

- [ ] `/health` responde
- [ ] A porta de desenvolvimento coincide com `server.port`
- [ ] Bearer é enviado após o login

[Ambiente](/pt/docs/client/setup/) · [Autenticação](/pt/docs/client/auth/)
