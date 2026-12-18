---
title: "IA"
description: "Configurar modelos e conversas"
sidebar:
  order: 8
  label: "IA"
---

A aba **IA** usa seu modelo e sua chave. Não exige conta do Luotopia.

## Configuração

Em **Configurações → IA**, preencha os campos e toque em **Testar conexão** e **Salvar**.

| Opção | Uso |
|---|---|
| Provedor | Predefinido ou personalizado |
| Formato de API | O do provedor personalizado |
| Endereço | URL base do provedor |
| Chave | Fica no aparelho. Proteja-a. |
| Modelo | Digite o nome ou baixe a lista e escolha um |
| Instruções do sistema | Opcionais, em Parâmetros do modelo |
| Assistentes, habilidades e MCP | Configure assistentes, ative habilidades e adicione serviços |
| Acesso à web | Ativo inicialmente. Ao desativar, ferramentas como a busca desaparecem. O texto da web fica no espaço local como conteúdo não confiável, fora da conversa. |
| Busca | tinyfish integrado. bocha, brave e tavily exigem chave própria. |

## Conversas

Escreva na caixa de texto. No topo, crie, alterne, renomeie, fixe ou exclua conversas. Elas são recuperadas do armazenamento local. O menu superior direito permite compactar o contexto, gerar imagens e ler em voz alta.

Ao lado do envio ficam o modelo, os anexos e o microfone. Expanda os controles avançados para mudar automação, assistente, habilidades ou MCP nas próximas solicitações. Imagens, arquivos e ferramentas dependem do modelo.

Consultas de notas ou saldo costumam ser diretas. Criar reservas ou eventos exige confirmação. Cada operação financeira deve ser confirmada separadamente. Se solicitado, entre ou verifique sua identidade. O cartão de resultado abre o serviço correspondente.

## Pagamentos com ajuda da IA

1. Peça a consulta do saldo de água, luz ou internet e a criação do pedido. Escolha o meio de pagamento no cartão de confirmação.
2. O app abre o Anxinfu da WHU para água e luz ou Alipay, WeChat Pay ou UnionPay para internet.
3. **Você conclui o pagamento** no caixa. A IA não faz débitos automáticos.

> [!IMPORTANT]
> Se um lote contiver pagamentos, confira e confirme cada pedido separadamente.

Se sair sem pagar, o pedido fica em aberto e o aviso não volta. Inicie outro apenas se necessário. A verificação pode levar um minuto. Se o pagamento ainda não foi verificado, consulte o pedido `{orderNo}` e o saldo antes de repetir. Veja [Perguntas frequentes](/pt/docs/user/faq/).

## Voz

No menu superior direito de **IA → Leitura em voz alta**, escolha reconhecimento do sistema (speech_to_text), stts, Whisper offline (baixe o modelo), OpenAI ou DashScope em tempo real. O DashScope exige chave e pode reutilizar a do provedor compatível se o campo estiver vazio. Para ler, escolha Edge online ou stts do sistema. Permita o microfone para ditar.

## Diagnóstico

Confira URL, chave, modelo e conexão ao provedor. Consulte a fatura dele para uso e cobranças. Mostre ou oculte IA em **Configurações → Geral → Barra de navegação**.
