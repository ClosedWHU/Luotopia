---
title: WebView 頁面呼叫規範
description: AppWebViewPage 接入方式
sidebar:
  order: 13
  label: WebView
---

新增 WebView 頁面應優先使用 `AppWebViewPage`，不要在業務頁面重復編寫載入層、錯誤層、返回和重新整理邏輯。

## 框架邊界

頁面層透過平台中立抽象 `AppWebViewController`（`shared/presentation/widgets/webview/app_web_view_types.dart`）存取 WebView。標準 Flutter 平台統一使用 `zikzak_inappwebview`：Windows 底層為 WebView2，Linux 隨包交付 WPE 引擎。業務程式碼只面向抽象，不直接依賴外掛程式類型。OpenHarmony 使用獨立的兼容依賴清單。

`zikzak_inappwebview` 6.4.1 提供 Windows Cookie/profile、導覽攔截、文件起始指令碼及 `loadData(baseUrl)` 的 HTTP origin 支援。App 的 Windows 頁面與 Cookie 操作共同等待 `AppWindowsWebViewEnvironment`，按主機清理 Cookie 時覆蓋所有路徑並保留其他主機的工作階段。VPN 代理參數由既有 VPN 狀態在首次創建 environment 時提供；WebView2 的進程級環境創建後不能動態切換代理，需要重啟 App 才能使用新的參數。

Windows 實現目前另外固定到已合併的 [導覽攔截修復（#450）](https://github.com/arrrrny/zikzak_inappwebview/pull/450)，解決 6.4.1 首次攔截導覽掛起及後續導覽丟失策略的問題；該修復發佈後可移除臨時 Git override。

`AppWebViewPage` 負責通用生命週期：

- 創建並持有 `AppWebViewController`
- 預設啟用 JavaScript
- Android：`controller.configureAndroid(useWideViewPort: true, textZoom: 100, ...)`
- 首次導覽前自動注入校園 CAS 工作階段（見下）
- 統一標題欄、返回、重新整理、載入層、進度條、主框架錯誤層
- 返回：WebView 可後退時先 `goBack()`，否則退出頁面
- 導覽攔截與帶 headers 重新載入

工作階段與業務邊界：

- 預設 `primeCampusSession: true`：自動呼叫 `whuAuthProvider.primeCasCookiesForWebView(controller)`，把目前武大 CAS Cookie 寫入 WebView Cookie 儲存，校園頁免登入開啟；無有效工作階段時靜默匿名開啟
- 絕不能觸碰武大工作階段的頁面顯式傳 `primeCampusSession: false`
- 框架不判斷是否已登入、不做登入跳轉
- 不解析業務 URL、Cookie 或 JS 訊息
- 不注入業務 JS

業務邏輯留在業務頁面，透過回呼接入。

開發者選項中的 **WebView 偵錯** 僅用於排查，正式使用者路徑不應依賴。WebView 內若需 Toast，優先頁面級 UI 或 `showAppSnackBar*`（root），勿假設 WebView 內嵌 Scaffold 一定有 messenger。

## 基本頁面

```dart
return AppWebViewPage(
  title: '頁面標題',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

不需要重新整理按鈕時傳入 `showRefresh: false`。

## 需要登入或工作階段準備

CAS Cookie 注入由框架自動完成（`primeCampusSession` 預設 `true`），業務側不需要再手動呼叫。登入檢查、服務授權等業務前置條件放在 `initialRequest` 中。未滿足條件時返回 `null`，並用頁面狀態配合 `overlayBuilder` 展示業務提示。

```dart
return AppWebViewPage(
  title: '校園應用',
  preparingMessage: '正在準備校園應用...',
  loadingMessage: '正在載入校園應用...',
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
> 特殊場景需在業務程式碼手動補注入時，使用新簽名 `whuAuthProvider.primeCasCookiesForWebView(controller)`（參數為 `AppWebViewController`）；無有效 CAS 工作階段時拋 `WhuAuthException`。

## 需要指定 Headers

UA、`X-Requested-With`、`Referer` 等由業務頁面定義；通用層避免重復攔截循環。

```dart
return AppWebViewPage(
  title: '珞珈 E 卡',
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

## 需要 JS Bridge

在 `onControllerCreated` 註冊 channel，在 `onPageFinished` 注入**該業務自有**指令碼。
channel 名、注入指令碼內容屬於業務實現，公開文件只用佔位示意：

```dart
return AppWebViewPage(
  title: '業務頁',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // 含登入/工作階段準備
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // 名稱由業務約定
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // 業務側提供
  },
);
```

Bridge 回呼中可彈窗、寫倉儲或 `showAppSnackBar*`；不要把業務規則寫進 `AppWebViewPage`。
**不要**在公開文件貼上完整注入指令碼或校內頁面 DOM 選擇器。

## 新頁面自查

- 除 `AppWebViewPage` 外，不直接實例化 WebView 控制器；業務程式碼只面向 `AppWebViewController` 抽象
- 不複製載入層、錯誤層、返回鍵和重新整理按鈕樣板
- 認證、Header、JS bridge 只透過回呼接入
- 敏感 Cookie、token、學號、姓名、裝置指紋不寫入程式碼或可提交文件
- 需要武大統一身分認證時優先復用 `whu_auth`，不要在頁面層拼接 Cookie
