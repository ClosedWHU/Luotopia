---
title: "선언형 UI(SDUI)"
description: "spec에서 Widget 렌더링, 컴포넌트 목록 및 JS 생성기"
sidebar:
  order: 19
  label: "선언형 UI"
---

`lib/core/ui/sdui/`는 JSON 트리(spec)를 앱 디자인 시스템으로 실제 Widget으로 변환하는 선언형 UI 런타임입니다.

플러그인 시스템에 의존하지 않으며 렌더러는 생성 주체와 관계없이 spec만 처리합니다. 다음 방식으로 생성할 수 있습니다.

- Dart에서 반복되는 카드 구조를 데이터로 정의
- 원격 설정으로 문서를 배포해 앱 업데이트 없이 일부 레이아웃 조정
- fjs 샌드박스 안의 스크립트([업데이트](/ko/docs/client/updates/))

## 역할 경계

| 항목 | SDUI가 다루는 것 | 제외 |
|---|---|---|
| 렌더링 | 목록에 있는 노드 | 임의의 Flutter Widget |
| 스타일 | 토큰 (`'md'` / `'primary'` / `'titleLarge'`) | 구체적인 수치, 색상값, 글자 크기 |
| 상호작용 | 작업 이름과 데이터 (`{'type':'navigate','route':...}`) | 콜백, 클로저, Dart 코드 |
| 기능 | 없음 | 네트워크, 파일, 탐색, 인증 정보 |

spec은 함수를 담거나 직접 부수 효과를 일으킬 수 없는 데이터입니다. 부수 효과는 이름 있는 작업으로 표현하며 실행 여부와 방법은 호스트의 `AppSduiActionSink`가 결정합니다.

## 문서 구조

```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "수도·전기 요금" },
  "root": {
    "type": "column",
    "spacing": "md",
    "children": [
      { "type": "text", "value": "{{title}}", "style": "titleLarge" },
      { "type": "dataRow", "$each": "rooms", "title": "{{item.name}}",
        "subtitle": "{{item.balance}} CNY" }
    ]
  }
}
```

- `sdui`: 버전. 불일치 시 호환성을 추측하지 않고 거부
- `root`: 루트 노드. 문서 전체가 단일 노드여도 됨
- `data`: 문서와 함께 배포하는 정적 데이터. 바인딩의 최종 대체 값
- 구조 키는 `type`과 `children`, 제어 키는 `$`로 시작하며 나머지는 컴포넌트 prop

## 제어 키

| 키 | 효과 |
|---|---|
| `$each` | 컬렉션에 대해 노드를 반복하고 요소를 `item`, 인덱스를 `index`에 바인딩 |
| `$as` / `$index` | 위 두 바인딩 이름 변경 |
| `$when` | 거짓이면 노드 전체를 렌더링하지 않음 |
| `$key` | 반복 시 고정 식별자로 재빌드 중 상태 손실 방지 |
| `$slot` | 여러 슬롯을 가진 컴포넌트의 이름 있는 자식 슬롯 |

문자열의 `{{path}}`는 텍스트 보간입니다. `{"$state": "path"}`는 숫자나 불리언 등 원래 타입을 유지합니다. 이름은 `$each` 지역 변수, 런타임 `AppSduiStore`, spec의 `data` 순으로 찾습니다.

## 컴포넌트 목록

| 분류 | 컴포넌트 |
|---|---|
| 레이아웃 | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| 콘텐츠 | `text` `icon` `image` `badge` |
| 컨트롤 | `button` `iconButton` `chip` `buttonRow` |
| 컨테이너와 행 | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| 폼 | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| 피드백 | `loading` `empty` `error` `progress` |

각 컴포넌트는 기존 파사드(`AppSurfaceCard`, `AppDataRow`, `AppFilledButton`, `AppSkin.button` 등)에 대응합니다. 세 가지 디자인의 외관, 누름 피드백과 busy/enabled 규칙은 디자인 시스템이 제공하며 spec이 우회할 수 없습니다.

`appSduiComponentReference()`는 검증기와 같은 설명자에서 각 prop 타입과 값이 담긴 기계 판독용 목록을 만들어 렌더링과 차이가 생기지 않도록 합니다.

`list` / `grid`의 `items`는 템플릿으로 지연 로드합니다. `$each`는 한꺼번에 펼치므로 짧은 컬렉션에 적합합니다.

## 폼

`name`이 있는 필드는 `AppSduiStore`를 직접 읽고 씁니다. 입력하면 스토어를 갱신하고 알림을 보내 트리를 다시 만듭니다. 같은 화면의 `{{path}}`는 같은 프레임에 바뀌므로 생성기에 레이아웃 재계산을 요청할 필요가 없습니다.

`form`과 `submitButton`은 Flutter `Form`으로 검증합니다. 제출 payload에는 스토어 스냅샷 `values`가 포함됩니다.

## 작업

```json
{ "type": "button", "label": "납부",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

- `set` / `merge` / `reset` 은 렌더러가 내부 처리하며 스토어만 변경합니다.
- 나머지는 호스트의 `AppSduiActionSink`로 넘깁니다. 탐색은 호스트의 `pushGuarded` / `goGuarded`로만 처리하며 spec이 직접 경로를 제어할 수 없습니다.
- `action` 은 길이 제한이 있는 배열로 순차 실행할 수 있습니다.
- 컴포넌트가 선택·입력 직후 chip의 `selected`, 필드의 `value`, 제출 시 `values`를 payload에 합칩니다. 미리 예측할 필요가 없습니다.
- sink가 없으면 아무 일도 일어나지 않으므로 미리보기에서 자유롭게 눌러 볼 수 있습니다.

## 이미지

기본적으로 허용된 접두사로 시작하고 `..`가 없는 번들 자산만 사용합니다. 네트워크 이미지는 호스트에서 `AppSduiImagePolicy(allowNetwork: true)`를 지정해야 하며 `https`만 허용합니다. CDN 제한에는 `networkValidator`를 전달합니다. 거부 시 issue를 보고하고 대체 아이콘을 표시합니다.

## 오류 동작

`AppSduiLimits` 한도는 깊이 32, 노드 4096개, 노드당 자식 512개, 텍스트 8192자, spec 1 MB, 스크립트 512 KB, `$each` 512회, 목록 2000개입니다.

| 조건 | 처리 |
|---|---|
| 구조 오류(버전, `type` 누락, 한도 초과, JSON이 아닌 값) | 전체 문서를 거부하고 issue 목록 반환. `AppSduiDocument`가 `fallback` 렌더링 |
| 미등록 컴포넌트 | issue 보고 후 해당 노드만 생략하거나 대체 표시 |
| 미선언 prop, 타입 오류, 알 수 없는 token | issue 보고 후 해당 prop에 대체 값 사용 |
| 바인딩 경로 없음 | 빈 문자열로 보간. `$each`는 issue 보고 후 생략 |

구조 오류는 거부하고 의미 오류는 부분적으로 처리합니다. 모든 issue는 고정된 `AppSduiIssueCodes`로 `onIssue`에 전달합니다. 배포판에서는 선택 사항이며 생성기 개발 중에는 반드시 연결합니다.

`AppSduiView.validate`는 기본적으로 마운트 시 트리 전체를 카탈로그와 한 번 대조합니다. 렌더링 시점의 보고만 원하면 끕니다.

## JS 생성기

`core/scripting/sdui_js_prelude.dart` → ES 모듈 `luotopia:sdui`

```js
import { spec, column, text, card, dataRow, each } from 'luotopia:sdui';

export function render(input) {
  return spec(column({ spacing: 'md' },
    text(input.title, { style: 'titleLarge' }),
    card({ padding: 'base' },
      dataRow({ ...each('rooms'), title: '{{item.name}}' }),
    ),
  ));
}
```

`AppSduiJsRenderer`가 실행해 `AppSduiSpec`을 만듭니다. 업데이트 파서와 에이전트 스크립트 도구와 같은 샌드박스에서 `JsBuiltinOptions.none()`(fetch / fs / timers 없음), `initWithoutBridge()`(Dart 브리지 없음), 메모리 32 MB, 스택 512 KB, 호출마다 새 엔진과 강제 시간 제한을 사용합니다.

`render(input)`은 입력으로만 레이아웃을 계산하는 순수 함수입니다. 호스트 네트워크나 인증 정보에 접근하려면 별도 계층에서 기능 브리지를 설계해야 합니다.

`AppSduiJsFailure`는 엔진 사용 불가·시간 초과(대체 처리), 스크립트 오류(작성자에게 상세 전달), spec 거부(실행 성공이나 현재 버전에서 렌더링 불가)를 구분합니다.

## 컴포넌트 추가

1. `app_sdui_components_*.dart` 에 builder와 설명자(prop 타입, 자식 수, 필수 항목)를 추가합니다.
2. JS에서 사용하려면 prelude에도 builder를 추가합니다. `sdui_js_prelude_test.dart`가 불일치를 검사합니다.
3. 서비스 컴포넌트는 `core/ui`에 넣지 말고 기능 카탈로그에 등록해 핵심 목록에 `merge`합니다.

## 관련 항목

[미니 앱](/ko/docs/client/campus-sub-apps/) · [업데이트](/ko/docs/client/updates/) · [UI](/ko/docs/client/components/) · [원격 설정](/ko/docs/client/cloud-control/)
