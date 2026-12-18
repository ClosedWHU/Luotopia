---
title: "WebView 화면 규칙"
description: "AppWebViewPage 사용법"
sidebar:
  order: 13
  label: "WebView"
---

새 화면은 `AppWebViewPage`를 사용해 로딩, 오류, 뒤로 가기와 새로 고침 처리를 중복 구현하지 않습니다.

## 프레임워크 역할

화면은 `AppWebViewController`(`shared/presentation/widgets/webview/app_web_view_types.dart`) 추상화만 사용하며 플러그인 타입에 의존하지 않습니다. 표준 Flutter는 `zikzak_inappwebview`로 통일하고 Windows는 WebView2, Linux는 동봉한 WPE를 사용합니다. OpenHarmony는 별도 호환 의존성 목록을 사용합니다.

`zikzak_inappwebview` 6.4.1은 Windows Cookie/profile, 탐색 가로채기, 문서 시작 스크립트와 `loadData(baseUrl)` HTTP origin을 지원합니다. 화면과 Cookie 작업은 모두 `AppWindowsWebViewEnvironment`를 기다립니다. 호스트별 삭제는 모든 경로에 적용하고 다른 호스트 세션은 유지합니다. WebView2 프로세스 환경을 처음 만들 때 VPN 상태에서 프록시를 설정하므로 변경 후 앱을 다시 시작해야 합니다.

Windows는 병합된 [수정 #450](https://github.com/arrrrny/zikzak_inappwebview/pull/450)에 고정합니다. 6.4.1의 첫 탐색 가로채기 중 멈춤과 이후 정책 소실을 수정하며 정식 배포 후 Git override를 제거할 수 있습니다.

`AppWebViewPage`

- `AppWebViewController` 를 생성·보관하고 JavaScript를 기본으로 켭니다.
- Android: `controller.configureAndroid(useWideViewPort: true, textZoom: 100, ...)`
- 첫 탐색 전 CAS를 주입하고 제목 표시줄, 새로 고침, 로딩, 진행률과 메인 프레임 오류 표시를 통일합니다.
- 뒤로 갈 수 있으면 `goBack()`, 아니면 화면을 닫습니다. 탐색 가로채기와 헤더를 포함한 다시 로드를 지원합니다.

기본값 `primeCampusSession: true`는 `whuAuthProvider.primeCasCookiesForWebView(controller)`로 WHU CAS Cookie를 WebView에 저장해 교내 페이지 재로그인을 생략합니다. 유효하지 않으면 익명으로 엽니다. WHU 세션에 접근하면 안 되는 페이지는 `primeCampusSession: false`를 명시합니다.

로그인 판단과 이동, 서비스 URL, Cookie, JS 메시지 분석과 전용 JS 주입은 기능별 콜백에서 처리합니다. 개발자 WebView 디버깅은 문제 조사용입니다. 내장 Scaffold에 messenger가 있다고 가정하지 말고 알림은 화면 UI 또는 루트 `showAppSnackBar*`를 사용합니다.

## 기본 화면

```dart
return AppWebViewPage(
  title: '페이지 제목',
  initialRequest: (_) {
    return AppWebViewRequest(uri: Uri.parse('https://example.com'));
  },
);
```

새로 고침 버튼이 필요 없으면 `showRefresh: false`로 설정합니다.

## 로그인 및 세션 준비

CAS Cookie는 자동 주입됩니다. `initialRequest`에서 로그인과 서비스 권한 등을 확인합니다. 조건을 충족하지 않으면 `null`을 반환하고 화면 상태와 `overlayBuilder`로 안내합니다.

```dart
return AppWebViewPage(
  title: '교내 앱',
  preparingMessage: '교내 앱 준비 중…',
  loadingMessage: '교내 앱 로딩 중…',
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
> 추가 수동 주입이 필요하면 `whuAuthProvider.primeCasCookiesForWebView(controller)`에 `AppWebViewController`를 전달합니다. CAS 세션이 유효하지 않으면 `WhuAuthException`이 발생합니다.

## 헤더 지정

UA, `X-Requested-With`, `Referer`는 기능에서 정의하고 공통 계층의 반복 가로채기를 방지합니다.

```dart
return AppWebViewPage(
  title: '뤄자 E 카드',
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

`onControllerCreated`에서 채널을 등록하고 `onPageFinished`에서 전용 스크립트를 주입합니다. 채널명과 스크립트는 예시입니다.

```dart
return AppWebViewPage(
  title: '서비스 화면',
  enableZoom: false,
  initialRequest: buildBusinessRequest, // 로그인 및 세션 준비 포함
  onControllerCreated: (controller) {
    controller.addJavaScriptChannel(
      'BusinessBridge', // 기능별로 이름 지정
      onMessageReceived: handleBridgeMessage,
    );
  },
  onPageFinished: (url, controller) async {
    await controller.runJavaScript(businessBridgeScript); // 기능에서 제공
  },
);
```

콜백에서 대화상자, 저장소 쓰기, `showAppSnackBar*`를 사용할 수 있습니다. 서비스 규칙은 `AppWebViewPage` 밖에 둡니다. 주입 스크립트 전문이나 교내 페이지 DOM 선택자는 공개하지 마세요.

## 새 화면 점검

- 컨트롤러 직접 생성은 `AppWebViewPage`에서만 수행. 기능은 `AppWebViewController` 사용
- 공통 UI를 복제하지 않고 인증, 헤더와 JS 브리지는 콜백으로 연결
- Cookie, 토큰, 학번, 이름, 기기 지문을 코드나 제출용 문서에 넣지 않음
- WHU 인증은 `whu_auth`를 사용하고 화면에서 Cookie를 조합하지 않음
