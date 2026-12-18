---
title: "Guide WebView"
description: "Intégrer AppWebViewPage"
sidebar:
  order: 13
  label: "WebView"
---

## Abstraction de plateforme
Utilisez `AppWebViewPage` et `AppWebViewController` de `shared/presentation/widgets/webview/app_web_view_types.dart`. Les plateformes Flutter emploient `zikzak_inappwebview` (WebView2 sous Windows, WPE fourni sous Linux). OpenHarmony possède ses propres dépendances. Isolez les types du plugin du code métier.

La version 6.4.1 gère profils Windows, cookies, interception, scripts initiaux et origines HTTP de `loadData(baseUrl)`. Attendez `AppWindowsWebViewEnvironment` pour les pages et cookies. Effacez tous les chemins du seul hôte choisi. Le proxy VPN est fixé à la création. Redémarrez pour le modifier. Gardez le [correctif de navigation nº 450](https://github.com/arrrrny/zikzak_inappwebview/pull/450) jusqu’à sa publication pour éviter blocages et pertes de règles.

## Cycle de vie
Le composant gère le contrôleur, active JavaScript et configure Android avec `useWideViewPort: true` et `textZoom: 100`. Il gère titre, chargement, progression, erreurs principales, interception et actualisation. Le retour appelle `goBack()` si possible avant fermeture. Masquez l’actualisation avec `showRefresh: false`.

```dart
return AppWebViewPage(
  title: 'Titre de page',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

## Sessions
Avant navigation, `primeCampusSession: true` initialise les cookies CAS valides ou ouvre la page anonymement. Désactivez ce paramètre pour les pages excluant les sessions WHU. Vérifiez connexion et autorisation dans `initialRequest`. Renvoyez null et affichez une invite via `overlayBuilder` si nécessaire.

```dart
return AppWebViewPage(
  title: 'Application du campus',
  preparingMessage: 'Préparation de Application du campus...',
  loadingMessage: 'Chargement de Application du campus...',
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
> L’appel manuel `whuAuthProvider.primeCasCookiesForWebView(controller)` prend un `AppWebViewController` et lève `WhuAuthException` sans session CAS valide.

## En-têtes
Définissez UA, `X-Requested-With` et `Referer` dans la fonctionnalité. Évitez les boucles d’interception.

```dart
return AppWebViewPage(
  title: 'Carte Luojia',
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

## JavaScript
Enregistrez le canal dans `onControllerCreated` et injectez les scripts spécifiques dans `onPageFinished`. Les noms ci-dessous sont fictifs.

```dart
return AppWebViewPage(
  title: 'Service',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // préparer la session
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // nom propre au service
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // fourni par le service
  },
);
```

## Vérification
Gardez redirections de connexion, analyse des URL, en-têtes, messages, fenêtres et écritures dans les rappels. Affichez les retours dans la page ou via `showAppSnackBar*` racine. Réservez le débogage au diagnostic. Réutilisez `whu_auth` et le composant. Ne publiez ni identifiants, ni empreintes, ni scripts complets, ni sélecteurs DOM du campus.
