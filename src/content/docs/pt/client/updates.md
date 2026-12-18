---
title: "Atualizar o app e os scripts"
description: "Responsabilidades de app_update, hot_update e site oficial"
sidebar:
  order: 15
  label: "Atualizações"
---

Os dois mecanismos usam o site oficial, fora do domínio `system` do servidor de negócio em `:6262`.

| | Pacote | Scripts |
|---|---|---|
| Código | `features/app_update` | `features/hot_update` |
| Conteúdo | APK, instaladores | Interpretadores JS |
| Origem | `GET /api/releases/latest` | `/hot-update/manifest.json` |
| Verificação | Sem autenticação | Ed25519 + checksum + sandbox |

## Verificar atualizações

Em Configurações → Sobre ou por aviso ao iniciar. A opção de desenvolvedor `receivePrereleaseUpdates`, ativa por padrão, controla `?prerelease=1`. Se desativada e sem versão estável, `not_found` aparece como erro. Veja [Migrações](/pt/docs/client/removed-and-migrated/#canal-de-atualizações).

## Atualização de scripts

- `DefaultScripts` inclui os scripts de reserva no pacote.
- Baixe → verifique a assinatura → teste em sandbox → salve no cache.
- Sem reserva nem cache, `getScript` retorna uma string vazia sem lançar exceção. Configurações indica a ausência local e mostra vN remota.
- Ao ampliar `ParserNames`, adicione uma reserva ou garanta que o carregamento e a UI não travem.

Documente o fluxo e as falhas sem publicar chaves privadas nem scripts completos.

[Módulos](/pt/docs/client/features/) · [Configurações](/pt/docs/user/settings/)
