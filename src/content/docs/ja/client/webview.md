---
title: "WebView 画面の規約"
description: "AppWebViewPage の使い方"
sidebar:
  order: 13
  label: "WebView"
---

新しい画面は `AppWebViewPage` を使い、読み込み、エラー、戻る、更新の処理を重複させません。

## フレームワークの責務

画面は `AppWebViewController`（`shared/presentation/widgets/webview/app_web_view_types.dart`）の抽象だけを使い、プラグイン型に依存しません。標準 Flutter は `zikzak_inappwebview` に統一し、Windows は WebView2、Linux は同梱 WPE を使います。OpenHarmony は専用の互換依存リストを使います。

`zikzak_inappwebview` 6.4.1 は Windows の Cookie/profile、ナビゲーションの中断、文書開始時スクリプト、`loadData(baseUrl)` の HTTP origin に対応します。画面と Cookie 操作は共に `AppWindowsWebViewEnvironment` を待ちます。ホスト単位の消去は全パスを対象とし、他ホストのセッションを保持します。WebView2 のプロセス環境作成時に VPN 状態からプロキシを決めるため、変更の反映にはアプリの再起動が必要です。

Windows はマージ済みの[修正 #450](https://github.com/arrrrny/zikzak_inappwebview/pull/450)に固定しています。6.4.1 の初回中断時の停止と以後のポリシー消失を修正するもので、正式配布後に Git override を削除できます。

`AppWebViewPage`

- `AppWebViewController` を作成・保持し、JavaScript は標準で有効にします。
- Android: `controller.configureAndroid(useWideViewPort: true, textZoom: 100, ...)`
- 初回遷移前に CAS を注入し、タイトルバー、更新、読み込み、進捗、メインフレームのエラー表示を統一します。
- 戻れる場合は `goBack()`、それ以外は画面を閉じます。遷移の中断とヘッダー付き再読み込みに対応します。

標準の `primeCampusSession: true` は `whuAuthProvider.primeCasCookiesForWebView(controller)` で WHU CAS Cookie を WebView に保存し、学内ページでの再ログインを省きます。無効なら匿名で開きます。WHU セッションに触れないページは `primeCampusSession: false` を明示します。

ログイン判定と誘導、業務 URL、Cookie、JS メッセージの解析、専用 JS の注入は機能側のコールバックで処理します。開発者の WebView デバッグは調査専用です。埋め込み Scaffold に messenger があると仮定せず、通知には画面 UI またはルートの `showAppSnackBar*` を使います。

## 基本画面

```dart
return AppWebViewPage(
  title: 'ページタイトル',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

更新ボタンが不要なら `showRefresh: false` を指定します。

## ログインとセッション準備

CAS Cookie は自動で注入します。`initialRequest` でログインやサービス認可などを確認し、条件を満たさなければ `null` を返し、画面の状態と `overlayBuilder` で案内を表示します。

```dart
return AppWebViewPage(
  title: '学内アプリ',
  preparingMessage: '学内アプリを準備中…',
  loadingMessage: '学内アプリを読み込み中…',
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
> 追加の手動注入が必要なときは `whuAuthProvider.primeCasCookiesForWebView(controller)` に `AppWebViewController` を渡します。CAS セッションが無効なら `WhuAuthException` が発生します。

## ヘッダーの指定

UA、`X-Requested-With`、`Referer` は機能側で設定し、共通層で繰り返し中断しないようにします。

```dart
return AppWebViewPage(
  title: '珞珈 E カード',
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

`onControllerCreated` でチャンネルを登録し `onPageFinished` で専用スクリプトを注入します。チャンネル名とスクリプトは例示用です。

```dart
return AppWebViewPage(
  title: 'サービス画面',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // ログイン・セッション準備を含む
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // 機能ごとに命名
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // 機能側で用意
  },
);
```

コールバックでダイアログ、リポジトリへの保存、`showAppSnackBar*` を使えます。業務規則は `AppWebViewPage` の外に置きます。注入スクリプト全文や学内ページの DOM セレクターを公開しないでください。

## 新規画面のチェック

- コントローラーの直接生成は `AppWebViewPage` のみ。機能側は `AppWebViewController` を使用
- 共通 UI を複製せず、認証、ヘッダー、JS ブリッジはコールバックから接続
- Cookie、トークン、学籍番号、氏名、端末識別情報をコードや提出用文書に含めない
- WHU 認証は `whu_auth` を使い画面で Cookie を組み立てない
