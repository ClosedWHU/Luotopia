---
title: "Configurações"
description: "Aparência, início, clima, widgets e opções de desenvolvedor"
sidebar:
  order: 9
  label: "Configurações"
---

No topo de **Configurações** estão as [contas do Luotopia e da WHU](/pt/docs/user/accounts/).

## Geral

Configure idioma, notificações e [navegação principal](/pt/docs/user/getting-started/#navegação-principal). Oculte o fórum e ordene as abas. A primeira visível abre ao iniciar. Limpar o cache normalmente mantém contas e grades. Leia o aviso antes de confirmar.

## Aparência e Início

Escolha tema claro ou escuro e cores. Cada tela (Início, Campus, Configurações, Agenda, Fórum e IA) pode ter seu próprio fundo, uma foto local, a imagem diária do Bing ou nenhum. Em Início, Grade de horários, Grupos de grades e Avisos de aulas, ajuste blocos, hora inicial, altura, intervalo de almoço, transparência, área em telas largas, grades e lembretes.

## Notificações e privacidade

Confira os canais e as permissões disponíveis. Em Privacidade, gerencie dados locais e telemetria opcional. Análise, relatórios de falhas e desempenho começam desativados. Para modelos e assistentes, veja [IA](/pt/docs/user/ai/).

## Clima, widgets e links

O app consulta diretamente OpenMeteo, Xiaomi, AccuWeather ou outros provedores para mostrar o clima no Campus. Alguns exigem chave de API. Configure localização, intervalo e padrão de qualidade do ar. Sincronize o estilo da grade com o widget e adicione pela página, se possível, ou siga o guia. Os links de projetos vêm de um JSON estático do site oficial.

## Atualização de scripts

Em **Configurações → Atualização de scripts**, compare as versões locais e remotas dos interpretadores acadêmicos e do campus. Puxe para baixo para buscar e baixar, inclusive quando não houver cópia local. O app é atualizado separadamente.

## Sobre

Inclui versão, descrição, documentos legais e licenças. **Verificar atualizações** consulta o site oficial e inclui betas por padrão. O Android baixa pelo app. Os demais sistemas abrem a página de versões. Toque várias vezes no número da versão para ativar o modo de desenvolvedor.

| Opção de desenvolvedor | Uso |
|---|---|
| Servidor personalizado | Testar autenticação e APIs do Luotopia |
| Receber betas | Se desativada e sem versão estável, o app pode informar que está atualizado ou que não conseguiu verificar |
| Depuração de WebView | Diagnóstico |

Use `http://10.0.2.2:6262` no emulador Android e `http://IP_LOCAL_DO_PC:6262` no aparelho físico. Para uso comum, mantenha os padrões.
