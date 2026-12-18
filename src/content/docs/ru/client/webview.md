---
title: "Правила использования WebView"
description: "Интеграция AppWebViewPage"
sidebar:
  order: 13
  label: "WebView"
---

Для новых экранов используйте `AppWebViewPage` с общей обработкой загрузки, ошибок, возврата и обновления.

## Границы платформы

Страницы используют только абстракцию `AppWebViewController` (`shared/presentation/widgets/webview/app_web_view_types.dart`). Стандартные платформы Flutter работают через `zikzak_inappwebview` (Windows — WebView2, Linux — встроенный WPE). Для OpenHarmony используется отдельный набор зависимостей. Не привязывайте код сервиса к типам плагина.

`zikzak_inappwebview` 6.4.1 поддерживает cookie и профили Windows, перехват навигации, скрипты начала документа и HTTP origin для `loadData(baseUrl)`. На Windows и страницы, и операции с cookie дожидаются `AppWindowsWebViewEnvironment`. Очистка по хосту охватывает все его пути, сохраняя сеансы других хостов. При первом создании среды процесса WebView2 используются текущие параметры прокси VPN. Для изменения нужен перезапуск приложения.

Для Windows закреплено [исправление навигации #450](https://github.com/arrrrny/zikzak_inappwebview/pull/450). Оно устраняет зависание первого перехвата и потерю политики при следующих переходах в 6.4.1. Удалите временный Git override после выпуска исправления.

## Жизненный цикл

- `AppWebViewPage` создаёт и хранит `AppWebViewController`, включает JavaScript по умолчанию.
- Android — `controller.configureAndroid(useWideViewPort: true, textZoom: 100, ...)`.
- До первого перехода подготавливается CAS. Общий экран управляет заголовком, загрузкой, прогрессом, ошибками основного фрейма, обновлением, перехватом и повторной загрузкой с заголовками.
- Для возврата сначала `goBack()`, если истории нет — выход со страницы.

По умолчанию `primeCampusSession: true` вызывает `whuAuthProvider.primeCasCookiesForWebView(controller)` и переносит cookie WHU CAS в WebView. Без действующего сеанса страница открывается анонимно. Если доступ к сеансу запрещён, явно укажите `primeCampusSession: false`.

Общий слой не проверяет вход, не перенаправляет для входа, не разбирает прикладные URL, cookie и сообщения JS и не внедряет скрипты сервиса. Используйте обработчики страницы. Отладку WebView в настройках разработчика оставьте для диагностики. Для уведомлений используйте UI страницы или `showAppSnackBar*` (root), поскольку у вложенного Scaffold может не быть messenger.

## Простой экран

```dart
return AppWebViewPage(
  title: 'Заголовок',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

`showRefresh: false` скрывает кнопку обновления.

## Вход и подготовка сеанса

Не дублируйте автоматическую подготовку CAS. В `initialRequest` проверьте вход и доступ к сервису. При отказе верните `null` и покажите подсказку через состояние экрана и `overlayBuilder`.

```dart
return AppWebViewPage(
  title: 'Сервис кампуса',
  preparingMessage: 'Подготовка приложения…',
  loadingMessage: 'Загрузка приложения…',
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
> При необходимости ручной подготовки передайте `AppWebViewController` в `whuAuthProvider.primeCasCookiesForWebView(controller)`. Без действующего CAS метод выбросит `WhuAuthException`.

## Заголовки

Экран задаёт UA, `X-Requested-With`, `Referer`. Общий слой предотвращает цикл перехватов.

```dart
return AppWebViewPage(
  title: 'E-карта',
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

## JS Bridge

Регистрируйте канал в `onControllerCreated`, внедряйте скрипт сервиса в `onPageFinished`. Названия в примере условны.

```dart
return AppWebViewPage(
  title: 'Страница сервиса',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // Вход и сеанс
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // Имя задаёт сервис
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // Скрипт сервиса
  },
);
```

Обработчик моста может открыть диалог, записать в репозиторий или вызвать `showAppSnackBar*`. Оставляйте правила в сервисе. Не публикуйте полные скрипты и селекторы DOM университетских страниц.

## Проверка

- Контроллер создаётся только внутри `AppWebViewPage`.
- Не дублируйте UI загрузки, ошибок, возврата и обновления.
- Вход, заголовки и мост JS только через обработчики.
- Не записывайте cookie, токены, номера студентов, имена и отпечатки устройств в код и документы.
- Для CAS используйте `whu_auth` без ручной сборки cookie на странице.
