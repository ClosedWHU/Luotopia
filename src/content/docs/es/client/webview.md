---
title: "Integrar páginas WebView"
description: "Uso de AppWebViewPage"
sidebar:
  order: 13
  label: "WebView"
---

## Capa común

Usa `AppWebViewPage` y la abstracción multiplataforma `AppWebViewController` (`shared/presentation/widgets/webview/app_web_view_types.dart`). El código de negocio no debe importar tipos del complemento. Flutter usa `zikzak_inappwebview` con WebView2 en Windows y WPE incluido en Linux. OpenHarmony mantiene dependencias compatibles separadas.

La versión 6.4.1 admite perfiles y cookies de Windows, interceptación de navegación, scripts al inicio del documento y origen HTTP en `loadData(baseUrl)`. Las páginas y operaciones de cookies esperan a `AppWindowsWebViewEnvironment`. Borrar cookies de un host incluye todas sus rutas y conserva otros hosts. El proxy de VPN se fija al crear el entorno de WebView2. Reinicia la app para cambiarlo.

Windows usa además la [corrección de navegación #450](https://github.com/arrrrny/zikzak_inappwebview/pull/450) para evitar el bloqueo inicial y la pérdida posterior de la política. Retira la sustitución temporal de Git cuando se publique.

## Ciclo de vida

- `AppWebViewPage` crea y conserva el controlador. JavaScript viene activo. Android usa `controller.configureAndroid(useWideViewPort: true, textZoom: 100, ...)`.
- Centraliza título, recarga, progreso, carga, errores del marco principal, interceptación y recarga con cabeceras. Atrás llama a `goBack()` si hay historial y sale de la página en caso contrario.
- Antes de la primera navegación, `primeCampusSession: true` llama por defecto a `whuAuthProvider.primeCasCookiesForWebView(controller)` para copiar cookies de CAS. Sin sesión válida se abre de forma anónima.
- Si la página debe aislarse de WHU, indica `primeCampusSession: false`.
- Gestiona el acceso, las redirecciones, las URL, las cookies y los mensajes o scripts de negocio mediante callbacks de la página.

Usa la depuración WebView solo para diagnóstico. Para avisos usa la UI de la página o `showAppSnackBar*`. Un Scaffold integrado puede carecer de messenger.

## Página básica

```dart
return AppWebViewPage(
  title: 'Título de la página',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

`showRefresh: false` oculta el botón de recarga.

## Preparar la sesión

La inyección CAS es automática. Comprueba el acceso y la autorización en `initialRequest`. Si faltan, devuelve `null` y muestra el aviso con `overlayBuilder`.

```dart
return AppWebViewPage(
  title: 'Aplicación del campus',
  preparingMessage: 'Preparando la aplicación...',
  loadingMessage: 'Cargando la aplicación...',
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
> Si debes repetir la inyección manualmente, pasa un `AppWebViewController` a `whuAuthProvider.primeCasCookiesForWebView(controller)`. Sin sesión CAS válida lanza `WhuAuthException`.

## Cabeceras

Define UA, `X-Requested-With` y `Referer` en la página. La capa común evita bucles de interceptación.

```dart
return AppWebViewPage(
  title: 'Tarjeta Luojia',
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

## Puente JavaScript

Registra el canal en `onControllerCreated` e inyecta el script propio en `onPageFinished`. Los nombres son ilustrativos.

```dart
return AppWebViewPage(
  title: 'Servicio',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // Prepara la sesión
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // Nombre del servicio
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // Script del servicio
  },
);
```

El callback puede abrir diálogos, escribir en el repositorio o usar `showAppSnackBar*`. Mantén las reglas fuera de `AppWebViewPage`.

## Revisión

- Solo `AppWebViewPage` crea controladores. Reutiliza sus capas, botones y callbacks.
- Usa `whu_auth` sin concatenar cookies en páginas.
- No publiques scripts completos ni selectores DOM internos. Excluye cookies sensibles, tokens, matrículas, nombres y huellas de dispositivo del código y documentación.
