---
title: "Testes"
description: "Estratégia e diretórios de testes do Flutter"
sidebar:
  order: 16
  label: "Testes"
---

## Execução

```bash
cd app
flutter test
# Exemplos por diretório
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Prefira `flutter test`. `dart test` pode falhar por dependências de UI.

| Nível | Cobertura |
|---|---|
| Unitário | Regras de domínio, conversões Dart, GPA e versões |
| Widget | Carregamento, estado vazio e erros |
| Integração | Opcional, com rede simulada. Em `integration_test/` há testes básicos, de streaming de IA e de voz |

Use `ProviderContainer` para ViewModel e Notifier. Simule `whu_auth` e Dio. Evite testar detalhes internos de `api_client` gerado. Com animações contínuas como `AppLoadingIndicator`, `pumpAndSettle` pode nunca terminar. Use `pump` com tempo limite ou um mock.

## Exemplos

| Caminho | Cobertura |
|---|---|
| `test/features/hot_update/` | Assinatura do manifesto e JSON canônico |
| `test/features/app_update/` | Comparação de versões |
| `test/features/campus/` | Exclusões da grade e layout |
| `test/features/item_detail/` | Atividades e animações |

[Estado](/pt/docs/client/state-management/) · [Arquitetura](/pt/docs/client/architecture/) · [Atualizações](/pt/docs/client/updates/)
