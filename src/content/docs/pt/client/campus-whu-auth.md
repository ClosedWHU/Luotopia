---
title: "Autenticação acadêmica no Campus"
description: "Integração de whu_auth para consultas e operações"
sidebar:
  order: 11
  label: "Acesso acadêmico"
---

## Arquitetura

O cliente combina MVVM leve com módulos por recurso. Em `lib/features/pages/campus/`, páginas e ViewModel controlam interação e estado. O domínio define modelos e regras. A camada de dados gerencia solicitações, interpretação e serviços externos. Funções específicas de um serviço ficam nele, como `sub_apps/timetable/course_import/`.

## Reutilizar a sessão

`lib/features/whu_auth/` encapsula login CAS, WebView, cookies, redirecionamentos e renovação. Não duplique essa lógica.

1. A pessoa entra em Conta da WHU pelo login único da WebView integrada.
2. O app guarda o cookie do CAS e pode obter uma sessão acadêmica.
3. A página verifica a autenticação. Se faltar, oferece abrir Conta da WHU. Se estiver ativa, pede uma sessão autorizada ao gateway e a repassa ao serviço de dados. **Sempre encerre a sessão ao terminar**. O serviço funciona sem contexto visual.

## Serviços de consulta

Buscam dados e podem salvá-los localmente sem modificar o estado remoto.

- Notas verifica o login, obtém a sessão, consulta o serviço e converte a resposta em modelos de tela.
- Grade horária busca as aulas pessoais e cria grades e atividades locais para o Início e as listas.

Salas livres, grade geral e materiais seguem esse modelo quando não gravam dados. Campus só abre a página. Ela mostra ausência de sessão, carregamento, erro, vazio ou sucesso. O serviço monta as solicitações e processa a resposta. Guarde os modelos específicos no módulo e mova para `shared` só os reutilizados entre módulos.

## Serviços interativos

Reservas de estudo ou esportes, códigos de pagamento e renovações de empréstimos em `sub_apps/library` exigem tratar explicitamente o estado remoto.

- Mostre o estado e as consequências de reservar, cancelar, renovar ou pagar. Peça confirmação ou use uma ação inequívoca.
- Separe os métodos de consulta e envio. Bloqueie o botão durante a solicitação e indique o progresso.
- Após o envio, consulte o estado remoto. Não grave um sucesso definitivo sem confirmação. Explique o erro e permita tentar de novo ou voltar a um estado seguro.

O ViewModel distingue carregamento inicial, disponibilidade, envio, atualização após sucesso, falha de envio e sessão expirada.

## Adicionar um serviço

Decida se precisa de CAS ou autorização acadêmica. Registre ícone e rota, defina o modelo mínimo e crie o serviço de dados se necessário. Pela página ou ViewModel, peça a sessão ao gateway, chame o serviço e cubra todos os estados. Confira primeiro se pode reutilizar a autenticação existente, outros serviços ou o importador.

## Erros e revisão

Se faltar acesso, ofereça login. Se o cookie expirar ou a autorização falhar, ofereça repetir ou entrar novamente. Diferencie erros HTTP de respostas inesperadas, como páginas de login, páginas de erro ou campos alterados. Não esconda erros nem mostre cookies ou segredos em registros ou telas.

Um aviso de desenvolvimento só serve antes de conectar dados reais. Entregue ícone, rota, página, serviço, modelo e estados juntos. Confira MVVM, reutilização do gateway, encerramento de sessões, privacidade e separação entre lógica de negócio e autenticação por tokens.
