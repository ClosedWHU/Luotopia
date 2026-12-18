---
title: "Declarative UI (SDUI)"
description: "Render JSON specifications, bind data and produce layouts in JavaScript"
sidebar:
  order: 19
  label: "Declarative UI"
---

## Boundaries
`lib/core/ui/sdui/` renders a JSON tree as native widgets using the app design system. Dart, remote configuration and [sandboxed fjs scripts](/en/docs/client/updates/) can all produce specifications. No plugin is required.

Use registered components, design tokens (`md`, `primary`, `titleLarge`) and named actions with data. Arbitrary widgets, raw styles, callbacks and executable code are excluded. Only the host can grant network, file, credential or navigation access through `AppSduiActionSink`.

## Document
```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "Utilities" },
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

Reject incompatible `sdui` versions. Supply `root` or a bare node. Static `data` supplies defaults. Nodes use `type` and `children` for structure, `$` prefixes for controls and other keys for props.

## Bindings
| Key | Effect |
|---|---|
| `$each` | Repeat with `item` and `index` |
| `$as`, `$index` | Rename these bindings |
| `$when` | Skip when false |
| `$key` | Stable identity across rebuilds |
| `$slot` | Named child slot |

`{{path}}` produces text. `{"$state":"path"}` preserves the original type. Resolve loop variables first, then `AppSduiStore`, then document data.

## Catalog
| Group | Components |
|---|---|
| Layout | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| Content | `text` `icon` `image` `badge` |
| Controls | `button` `iconButton` `chip` `buttonRow` |
| Containers and rows | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| Forms | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| Feedback | `loading` `empty` `error` `progress` |

Components map to facades such as `AppSurfaceCard`, `AppDataRow`, `AppFilledButton` and `AppSkin.button`. All three design languages preserve interaction and busy/enabled states. `appSduiComponentReference()` and validation share descriptors. Bind `items` on list/grid for lazy rendering. Reserve eager `$each` for short collections.

## Forms and actions
Named fields update `AppSduiStore` and rebuild dependent bindings in the same frame without recalling the producer. `form` and `submitButton` use Flutter Form validation. The submit payload includes a `values` snapshot.

```json
{ "type": "button", "label": "Pay",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

`set`, `merge` and `reset` modify local state. Other actions go to the sink and do nothing without one. Navigate only through host `pushGuarded` or `goGuarded`. Bounded action arrays run sequentially. Controls add `selected`, `value` or `values` to payloads.

## Images
Allow only bundled assets under approved prefixes without `..` by default. Enable HTTPS with `AppSduiImagePolicy(allowNetwork: true)` and optionally restrict CDNs via `networkValidator`. Rejections report an issue and show a fallback icon.

## Limits and failures
`AppSduiLimits` allows depth 32, 4096 nodes, 512 children per node, 8192 text characters, 1 MB per spec, 512 KB per script, 512 iterations and 2000 list items.

- Invalid versions, missing types, excess size or non-JSON values reject the document. `AppSduiDocument` displays `fallback`.
- Skip unknown components or show placeholders. Invalid props and tokens use defaults. Missing bindings interpolate empty text or skip `$each` with an issue.
- Connect `onIssue` during development for stable `AppSduiIssueCodes`. Disable `AppSduiView.validate` to skip initial catalog checks and report only rendering issues.

## JavaScript
`core/scripting/sdui_js_prelude.dart` exposes `luotopia:sdui`.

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

`AppSduiJsRenderer` produces `AppSduiSpec` using a fresh engine with a hard timeout, 32 MB memory and 512 KB stack. `JsBuiltinOptions.none()` disables fetch, filesystem and timers. `initWithoutBridge()` removes the Dart bridge. Keep `render(input)` pure. For `AppSduiJsFailure`, fall back on engine failure or timeout, return script error details to the author and distinguish rejected output from execution failure.

## Extend the catalog
Add a builder and descriptors for types, child counts and required properties in `app_sdui_components_*.dart`. Add a prelude builder for JS and check `sdui_js_prelude_test.dart`. Register business components in their feature and `merge` with the core catalog.
