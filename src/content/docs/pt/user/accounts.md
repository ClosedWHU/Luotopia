---
title: "Contas"
description: "A conta da WHU e a do Luotopia"
sidebar:
  order: 3
  label: "Contas"
---

O Luotopia usa duas contas independentes.

| | WHU | Luotopia |
|---|---|---|
| Uso | Grade, notas, progresso, reservas, esportes, cartão, e-mail, mensagens e hospital | Fórum, avaliações, sessões e segurança |
| Acesso | Topo de Configurações ou ao abrir um serviço | Topo de Configurações, onde aparece “Não conectado” |
| Servidor do Luotopia | Não recebe senhas nem cookies acadêmicos | Processa o login e as APIs da nuvem |

## Conta da WHU

Em **Configurações → Conta da WHU**, siga as instruções para entrar ou vincular a conta. Depois, consulte sua faculdade, curso e turma, refaça o vínculo ou saia.

A sessão e as credenciais acadêmicas ficam no aparelho. O cartão e o portal Smart Luojia usam essa sessão para abrir páginas da WHU. Sem ela, não dá para importar aulas ou notas nem reservar lugares de estudo.

## Conta do Luotopia

1. Abra **Configurações → Conta do Luotopia**.
2. Entre com nome de usuário ou e-mail e senha.
3. Ao se cadastrar, use pelo menos três caracteres no nome e seis na senha. O e-mail é opcional. O servidor define os domínios aceitos, como `@whu.edu.cn`.
4. Se solicitado, conclua o captcha, a segunda etapa de verificação ou a autenticação com chave de acesso.

Você pode editar o perfil, encerrar sessões neste e em outros aparelhos, configurar a segurança e gerenciar credenciais de API.

### API de dados abertos

Toda conta do Luotopia pode solicitar acesso de leitura. Para editar “O que comer hoje?”, vincule primeiro sua identidade da WHU.

Entre em **Configurações → Conta do Luotopia → Credenciais de API** ou [abra o gerenciamento de credenciais](https://luotopia.whu.sb/settings/luotopia-auth/api-credentials). Escolha os dados e as permissões. Só o app permite criar e gerenciar credenciais. Guarde a chave e o segredo, exibido uma única vez. Envie-os em `X-Api-Key` e `X-Api-Secret`. A rotação e a revogação têm efeito imediato.

[Dados abertos](/pt/open-data/) traz o catálogo, as permissões e exemplos. Consulte `GET https://data.whu.sb/v1/me` com suas credenciais para ver permissões, vínculo, limites e uso.

### Outras contas

**Configurações → Outras contas** mostra o estado de cada serviço. Os adaptadores de `features/account_center/` reúnem WHU CAS, Luotopia, e-mail, VPN, Zhiyin, Mango e Ham. Xiji, CS Yiban, Lepao, Chaoxing e o cadastro complementar de veículos elétricos usam repositórios próprios. As credenciais ficam separadas e são usadas sob demanda.

| Serviço | Uso |
|---|---|
| Coremail | E-mail universitário |
| aTrust | VPN |
| Zhiyin / Mango | Bicicletas elétricas compartilhadas |
| Ham | Login social |
| Chaoxing Xuexitong | Aulas, presença e vídeos |
| Lepao | Corridas |
| Xiji / CS Yiban | Laboratórios e premiações |

## Requisitos para avaliações

A conta da WHU basta para quase tudo. Para avaliar disciplinas, entre também no Luotopia e comprove a matrícula com uma credencial descartável do login único da WHU. O servidor verifica a disciplina sem receber cookies locais. Veja [Histórico acadêmico](/pt/docs/user/scores/) e [Notas e avaliações](/pt/docs/user/campus/#notas-e-avaliações).
