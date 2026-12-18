---
title: "Perguntas frequentes"
description: "Importação, avisos, pagamentos e troca de aparelho"
sidebar:
  order: 11
  label: "Perguntas frequentes"
---

## As aulas ou notas não são importadas

Confira a sessão em **Configurações → Conta da WHU** e o acesso ao sistema acadêmico. Conclua o captcha quando solicitado. Se houver manutenção, aguarde. Se persistir, saia e entre de novo.

## Código de pagamento inválido

Abra o código do cartão novamente. Não use capturas antigas. Confira a sessão da WHU e a hora do sistema. Tente a página web se disponível.

## Os lembretes não aparecem

Permita notificações para o Luotopia. No Android, ative o canal e os alarmes exatos e confira a economia de bateria. Verifique se o lembrete está ativo e não venceu.

## Erros de IA

Confira endereço, chave, modelo e formato de API em **Configurações → IA**. Teste a conexão. Não é preciso entrar no Luotopia. Para ditar, permita o microfone. Baixe o Whisper em Leitura em voz alta para uso offline. OpenAI e DashScope em tempo real exigem chave própria ou compatível.

## Não sei se um pagamento iniciado com IA deu certo

Aguarde cerca de um minuto. Se faltar verificar o pedido `{orderNo}`, consulte saldo e pedidos em **Campus → Água e luz** ou **Rede universitária → Pagamento de internet**. Se saiu sem pagar, o aviso não voltará e será preciso iniciar outro pedido para pagar.

> [!WARNING]
> Não repita o pagamento antes de conferir o resultado. Você pode pagar duas vezes.

## O hospital não mostra consultas, pagamentos ou contas

Atualize os scripts puxando para baixo em **Configurações → Atualização de scripts** e confira a sessão da WHU.

## Faltam dados após trocar de aparelho

A grade, as notas e a agenda ficam no aparelho. Exporte a grade em JSON e importe no novo dispositivo. Importe as notas de novo. A agenda ainda não tem backup confiável na nuvem. Use a mesma conta do Luotopia no fórum.

## Para onde vão as senhas?

| Conta | Destino |
|---|---|
| WHU | Sessão local para a universidade. O Luotopia não guarda a senha. |
| Luotopia | Só o serviço de login |
| IA | Só o provedor escolhido |

## Fórum e avaliações

Entre no Luotopia e ative o fórum em **Configurações → Geral → Barra de navegação**. Para avaliações, [comprove as disciplinas cursadas](/pt/docs/user/scores/). Se mudou de servidor, confira a conexão nas opções de desenvolvedor.

## Biblioteca

No Campus, Empréstimos mostra o histórico e os vencimentos. Reserva de estudo gerencia os assentos.

## Início vazio

Confira a [grade](/pt/docs/user/timetable/), a [agenda](/pt/docs/user/schedule/), o intervalo visível e a transparência do Início. Se o contraste for baixo, troque o fundo.

## Não é possível verificar atualizações

Confira `www.whu.sb` e toque em **Configurações → Sobre → Verificar atualizações**. O indicador aparece à direita. Betas são incluídos por padrão. Se desativá-los e só houver betas, a consulta pode falhar. A origem é o site oficial. Para bloqueios no macOS ou Windows, confira a assinatura e os requisitos do chip em Downloads.

## Instalar pelo TestFlight

Instale o TestFlight na App Store e abra o convite oficial. Siga o [guia ilustrado](/pt/docs/user/testflight/).

## Faltam scripts locais

Puxe para baixo em Atualização de scripts para baixar os interpretadores da WHU. Se falhar, o app mantém os integrados, mas podem faltar recursos novos. Isso não atualiza o APK.

## O ônibus não aparece

O cartão e o ícone são excludentes. Altere a [prévia de chegadas](/pt/docs/user/campus/#ônibus) ao editar o Campus.

## VPN e permissões

| Modo | Alcance |
|---|---|
| Interno | Só o Luotopia, sem permissão extra |
| Sistema, experimental | Todo o tráfego. Aceite o aviso do Android ou instale o perfil no iOS. |

Se a sessão expirar na verificação por SMS ou token, conecte de novo para repetir. A senha só vai ao servidor VPN.
