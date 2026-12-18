---
title: "플랫폼 대응"
description: "OS별 분기, HarmonyOS 및 넓은 화면 레이아웃"
sidebar:
  order: 7
  label: "플랫폼 대응"
---

## 원칙

모바일 우선 가변 레이아웃을 사용하고 넓은 화면에서는 NavigationRail이나 사이드바로 전환합니다. 데스크톱은 Material `InkWell` 등으로 마우스 오버와 포커스에 반응하도록 합니다.

> [!NOTE]
> Flutter Web의 `web/`, 빌드 대상, `lib`의 `kIsWeb`는 제거했습니다. 지원 플랫폼은 Android / iOS / Windows / macOS / Linux / HarmonyOS NEXT(ohos)입니다.

## OS별 분기

```dart
if (Platform.isAndroid) {
  // Android
} else if (Platform.isIOS) {
  // iOS
} else if (Platform.isWindows || Platform.isMacOS || Platform.isLinux) {
  // 데스크톱
} else if (Platform.operatingSystem == 'ohos') {
  // HarmonyOS NEXT
}
```

기능 차이는 분기보다 데이터로 표시합니다. `campus_grid_app.dart`의 `CampusGridApp`에 `ohosSafe`가 있습니다. 수도·전기·인터넷 요금 납부 등 미지원 기능은 `campus_page.dart`에서 `ohosSafe: false`로 두고 `campus_apps_grid.dart`에서 제외합니다.

## 기능별 차이

| 기능 | 참고 |
|---|---|
| 버스 도착 카드 | `layout.showBusPreviewCard`만 사용. 넓은 화면에서는 날씨와 두 열 표시 가능 |
| fjs | 네이티브 / FFI 의존. ohos는 `lib/core/scripting/fjs_runtime.dart`에서 대응 |
| 앱 업데이트 | 공식 사이트의 릴리스 자산을 OS별로 선택 |
| 위젯 | 일부 OS만 지원 |
| `ohos/` | 독립 프로젝트. `*Safe` 확인. aTrust VPN 확장 `ohos/entry/src/main/ets/vpnability/SangforVpnExtAbility.ets` 포함, ArkTS 난독화 적용. `tool/ohos/build.ps1`은 HAP 실패 시 1회 재시도. 자세한 내용은 `tool/ohos/BUILD.md` |

## 관련 항목

[UI](/ko/docs/client/components/) · [업데이트](/ko/docs/client/updates/) · [캠퍼스](/ko/docs/client/campus/)
