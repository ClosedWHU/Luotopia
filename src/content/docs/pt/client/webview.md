---
title: "Integrar páginas WebView"
description: "Uso de AppWebViewPage"
sidebar:
  order: 13
  label: "WebView"
---

## Camada comum

Use `AppWebViewPage` e a abstração multiplataforma `AppWebViewController` (`shared/presentation/widgets/webview/app_web_view_types.dart`). O código de negócio não deve importar tipos do plugin. Flutter usa `zikzak_inappwebview` com WebView2 no Windows e WPE incluído no Linux. OpenHarmony mantém dependências compatíveis separadas.

A versão 6.4.1 aceita perfis e cookies do Windows, interceptação de navegação, scripts no início do documento e origem HTTP em `loadData(baseUrl)`. As páginas e operações de cookies aguardam `AppWindowsWebViewEnvironment`. Limpar cookies de um host inclui todos os caminhos dele e preserva outros hosts. O proxy de VPN é definido ao criar o ambiente do WebView2. Reinicie o app para alterá-lo.

O Windows usa também a [correção de navegação #450](https://github.com/arrrrny/zikzak_inappwebview/pull/450) para evitar o travamento inicial e a perda posterior da política. Remova a substituição temporária do Git quando a correção for publicada.

## Ciclo de vida

- `AppWebViewPage` cria e mantém o controlador. JavaScript vem ativo. O Android usa `controller.configureAndroid(useWideViewPort: true, textZoom: 100, ...)`.
- Centraliza título, atualização, progresso, carregamento, erros do quadro principal, interceptação e recarga com cabeçalhos. Voltar chama `goBack()` se houver histórico ou sai da página caso contrário.
- Antes da primeira navegação, `primeCampusSession: true` chama por padrão `whuAuthProvider.primeCasCookiesForWebView(controller)` para copiar cookies do CAS. Sem sessão válida, abre de forma anônima.
- Se a página precisar ficar isolada da WHU, use `primeCampusSession: false`.
- Gerencie login, redirecionamentos, URLs, cookies e mensagens ou scripts de negócio por callbacks da página.

Use a depuração WebView só para diagnóstico. Para avisos, use a UI da página ou `showAppSnackBar*`. Um Scaffold incorporado pode não ter messenger.

## Página básica

```dart
return AppWebViewPage(
  title: 'Título da página',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

`showRefresh: false` oculta o botão de atualização.

## Preparar a sessão

A injeção CAS é automática. Verifique login e autorização em `initialRequest`. Se faltarem, retorne `null` e mostre o aviso com `overlayBuilder`.

```dart
return AppWebViewPage(
  title: 'Aplicativo do campus',
  preparingMessage: 'Preparando o aplicativo...',
  loadingMessage: 'Carregando o aplicativo...',
  initialRequest: (controller) async {
    if (!isAuthenticated) {
      setState(() => needsLogin = true);
      return null;
    }

    return AppWebViewRequest(uri: entryUri);
  },
  overlayBuilder: (context, state, controller) {
    if (!needsLogin) {
      return null;
    }
    return LoginRequiredOverlay(onLogin: openLoginPage);
  },
);
```

> [!NOTE]
> Se precisar repetir a injeção manualmente, passe um `AppWebViewController` a `whuAuthProvider.primeCasCookiesForWebView(controller)`. Sem sessão CAS válida, lança `WhuAuthException`.

## Cabeçalhos

Defina UA, `X-Requested-With` e `Referer` na página. A camada comum evita ciclos de interceptação.

```dart
return AppWebViewPage(
  title: 'Cartão Luojia',
  initialRequest: (controller) async {
    await controller.setUserAgent(smartCampusUserAgent);
    return AppWebViewRequest(
      uri: entryUri,
      headers: smartCampusHeaders(entryUri),
    );
  },
  onNavigationRequest: (request, controller) {
    final uri = Uri.tryParse(request.url);
    if (uri == null || uri.scheme != 'https') {
      return const AppWebViewNavigationAction.prevent();
    }
    if (shouldReloadWithHeaders(uri)) {
      return AppWebViewNavigationAction.reloadWithHeaders(
        uri,
        smartCampusHeaders(uri),
      );
    }
    return const AppWebViewNavigationAction.navigate();
  },
);
```

## Ponte JavaScript

Registre o canal em `onControllerCreated` e injete o script próprio em `onPageFinished`. Os nomes são ilustrativos.

```dart
return AppWebViewPage(
  title: 'Serviço',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // Prepara a sessão
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // Nome do serviço
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // Script do serviço
  },
);
```

O callback pode abrir diálogos, gravar no repositório ou usar `showAppSnackBar*`. Mantenha as regras fora de `AppWebViewPage`.

## Revisão

- Só `AppWebViewPage` cria controladores. Reutilize suas camadas, botões e callbacks.
- Use `whu_auth` sem concatenar cookies nas páginas.
- Não publique scripts completos nem seletores DOM internos. Exclua cookies sensíveis, tokens, matrículas, nomes e impressões digitais do aparelho do código e da documentação.
