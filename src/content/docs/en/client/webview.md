---
title: "WebView guidelines"
description: "Integrate AppWebViewPage"
sidebar:
  order: 13
  label: "WebView"
---

## Platform boundary
Use `AppWebViewPage` with `AppWebViewController` from `shared/presentation/widgets/webview/app_web_view_types.dart`. Standard Flutter targets use `zikzak_inappwebview` (WebView2 on Windows, bundled WPE on Linux). OpenHarmony has a separate dependency list. Keep plugin types out of business code.

Version 6.4.1 supports Windows profiles, cookies, interception, document-start scripts and HTTP origins for `loadData(baseUrl)`. Wait for `AppWindowsWebViewEnvironment` for pages and cookies. Clear every path of the selected host only. VPN proxy settings are fixed when the environment starts. Restart the app to change them. Keep the temporary [navigation fix #450](https://github.com/arrrrny/zikzak_inappwebview/pull/450) until released to prevent hangs and missing policies.

## Lifecycle
The wrapper owns the controller, enables JavaScript and configures Android with `useWideViewPort: true` and `textZoom: 100`. It manages the title, loading, progress, main-frame errors, interception and reloads. Back calls `goBack()` when possible before closing. Use `showRefresh: false` to hide refresh.

```dart
return AppWebViewPage(
  title: 'Page title',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

## Sessions
Before navigation, `primeCampusSession: true` primes valid CAS cookies or opens anonymously. Set it to false for pages that must never touch WHU sessions. Check login and service authorization in `initialRequest`. Return null and show an `overlayBuilder` prompt if needed.

```dart
return AppWebViewPage(
  title: 'Campus app',
  preparingMessage: 'Preparing Campus app...',
  loadingMessage: 'Loading Campus app...',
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
> Manual `whuAuthProvider.primeCasCookiesForWebView(controller)` takes an `AppWebViewController` and throws `WhuAuthException` without a valid CAS session.

## Headers
Define UA, `X-Requested-With` and `Referer` in the feature. Avoid repeated interception loops.

```dart
return AppWebViewPage(
  title: 'Luojia E-card',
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
Register the channel in `onControllerCreated` and inject feature-owned scripts in `onPageFinished`. The following names are placeholders.

```dart
return AppWebViewPage(
  title: 'Service',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // prepare authentication
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // feature-specific name
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // supplied by the feature
  },
);
```

## Review
Keep login redirects, URL parsing, headers, bridge messages, dialogs and repository writes in callbacks. Use page UI or root `showAppSnackBar*` for feedback. Debug mode is for diagnostics only. Reuse `whu_auth` and the wrapper. Never publish credentials, identifiers, fingerprints, full injection scripts or campus DOM selectors.
