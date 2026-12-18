---
title: 宣告式 UI（SDUI）
description: spec → Widget 渲染層、元件詞表與 JS 生產者
sidebar:
  order: 19
  label: 宣告式 UI
---

`lib/core/ui/sdui/` 是一層**宣告式 UI 執行階段**：吃一份 JSON 樹（spec），用本應用的設計系統渲染成真實 Widget。

它不是外掛程式系統，也不依賴外掛程式系統才有用。生產 spec 的可以是：

- Dart 程式碼（把一個反覆出現的卡片形狀抽成資料）
- cloud control 下發的文件（不發版調整一塊版面設定）
- 跑在 fjs 沙箱裡的指令碼（見 [更新與熱更新](/zh-hant/docs/client/updates/)）

渲染器不認識生產者，只認識 spec。

## 邊界

| | 屬於 SDUI | 不屬於 SDUI |
|--|----------|------------|
| 出圖 | 元件詞表內的節點 | 任意 Flutter Widget |
| 樣式 | token 名（`'md'` / `'primary'` / `'titleLarge'`） | 具體數值、色值、字號 |
| 互動 | 動作名 + 資料（`{'type':'navigate','route':...}`） | 回呼、閉包、Dart 程式碼 |
| 能力 | 無 | 網路、檔案、導覽、憑證 |

spec 是**資料**，不是程式碼：它不能持有函式，也不能自己發起任何副作用。所有副作用都表現為一個具名動作，交給宿主的 `AppSduiActionSink` 決定要不要執行、怎麼執行。

## 文件結構

```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "水電費" },
  "root": {
    "type": "column",
    "spacing": "md",
    "children": [
      { "type": "text", "value": "{{title}}", "style": "titleLarge" },
      { "type": "dataRow", "$each": "rooms", "title": "{{item.name}}",
        "subtitle": "{{item.balance}} 元" }
    ]
  }
}
```

- `sdui`：版本號碼。不匹配直接拒絕，不做兼容猜測。
- `root`：根節點。也可以整個文件就是一個裸節點。
- `data`：隨文件下發的靜態資料，作為綁定的兜底層。
- 節點：`type` + `children` 是結構鍵，`$` 前綴是控制鍵，其餘都是元件 prop。

## 控制鍵

| 鍵 | 作用 |
|----|------|
| `$each` | 按集合重復本節點，元素綁定為 `item`、下標為 `index` |
| `$as` / `$index` | 改這兩個綁定名 |
| `$when` | 值為假時整個節點不渲染 |
| `$key` | 重復時的穩定身分，避免重建丟狀態 |
| `$slot` | 命名子槽，供多槽元件使用 |

綁定寫法兩種：字串里的 `{{path}}` 插值（結果是文本），以及 `{"$state": "path"}`（保留原類型，給數字/布爾 prop 用）。

名字解析順序：`$each` 局部變數 → `AppSduiStore`（執行階段狀態）→ spec `data`。

## 元件詞表

| 分組 | 元件 |
|------|------|
| 版面設定 | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| 內容 | `text` `icon` `image` `badge` |
| 控件 | `button` `iconButton` `chip` `buttonRow` |
| 容器與行 | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| 表單 | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| 回饋 | `loading` `empty` `error` `progress` |

每個元件都映射到既有 facade（`AppSurfaceCard`、`AppDataRow`、`AppFilledButton`、`AppSkin.button` …），所以三套 design language 下的觀感、按壓回饋、busy/enabled 契約都由設計系統提供，spec 無從繞過。

機器可讀的詞表（含每個 prop 的類型與取值）由 `appSduiComponentReference()` 生成，與校驗器共用同一份描述符，不會和實際渲染漂移。

`list` / `grid` 綁定 `items` 時按模板懶載入；`$each` 是一次性展開，適合短集合。

## 表單

帶 `name` 的欄位直接讀寫 `AppSduiStore`：輸入 → 寫 store → store 通知 → 樹重建。同屏任何 `{{path}}` 在同一幀更新，**不需要回呼生產者重算版面設定**。

`form` + `submitButton` 走 Flutter 的 `Form` 校驗；`submitButton` 的動作 payload 里帶 `values`（store 快照）。

## 動作

```json
{ "type": "button", "label": "繳費",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

- 內置類型（渲染器自己處理，不需要宿主）：`set` / `merge` / `reset`，只改 store。
- 其餘一律交給宿主的 `AppSduiActionSink`。導覽必須由宿主用 `pushGuarded` / `goGuarded` 實現，spec 不能直接驅動路由。
- `action` 可以是數組，按序執行（長度有上限）。
- 元件會把使用者剛產生的值合併進 payload（chip 的 `selected`、欄位的 `value`、submit 的 `values`），spec 不必預測它。
- 沒有 sink 時動作是 no-op，所以預覽面可以隨便點。

## 圖片

預設只允許 bundle asset，且路徑必須在白名單前綴下、不含 `..`。網路圖要宿主顯式開 `AppSduiImagePolicy(allowNetwork: true)`，且只接受 `https`；需要 CDN 白名單就傳 `networkValidator`。被拒的源報 issue 並畫兜底圖示，不會出現破圖。

## 失敗語義

預算見 `AppSduiLimits`：深度 32、節點 4096、單節點子項 512、文本 8192 字符、spec 1 MB、指令碼 512 KB、`$each` 512 次、清單 2000 項。

| 情況 | 行為 |
|------|------|
| 結構不合法（版本、缺 `type`、超預算、非 JSON 值） | **整份拒絕**，返回 issue 清單；`AppSduiDocument` 畫 `fallback` |
| 元件未註冊 | 報 issue，該節點跳過（或 placeholder），其餘照常渲染 |
| prop 未聲明 / 類型不對 / token 不認識 | 報 issue，該 prop 用兜底值 |
| 綁定路徑解析不到 | 插值成空串，`$each` 報 issue 並跳過 |

原則是**結構錯誤拒絕、語義錯誤降級**：一份遠端版面設定里的一個錯字不該白屏，但一份結構就不對的文件不該被猜。

issue 全部透過 `onIssue` 出去，錯誤碼穩定（`AppSduiIssueCodes`）。發佈環境可以不接，開發生產者時必須接。

`AppSduiView.validate` 預設在掛載時對整棵樹做一次 catalog 校驗；只想要渲染期的 issue 就關掉它。

## JS 生產者

`core/scripting/sdui_js_prelude.dart` 提供一個 ES 模組 `luotopia:sdui`，指令碼這樣寫：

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

`AppSduiJsRenderer` 跑它並產出 `AppSduiSpec`。沙箱姿態與熱更新解析器、Agent 指令碼工具**完全一致**：`JsBuiltinOptions.none()`（無 fetch / fs / timers）、`initWithoutBridge()`（無 Dart 橋）、32 MB 記憶體 / 512 KB 棧、每次呼叫新建 engine、硬超時。

也就是說 `render(input)` 是**純函式**：它只能根據輸入算出一份版面設定，拿不到宿主任何東西。要網路、要憑證，得先有能力橋，那是另一層決策，不在這一層里。

失敗原因分得很細（`AppSduiJsFailure`）：引擎不可用 / 超時 → 回退，指令碼錯誤 → 把 detail 交回作者，spec 被拒 → 說明指令碼跑通了但產物這版畫不了。

## 新增元件

1. 在 `app_sdui_components_*.dart` 里加 builder + 描述符（prop 類型、子節點數量、必填項）
2. JS 側要能寫就在 prelude 加一個 builder（`sdui_js_prelude_test.dart` 會檢查兩邊不同步）
3. 業務元件不要放 `core/ui`：在 feature 里註冊進 catalog，再 `merge` 到核心詞表上

## 相關

- [子應用目錄](/zh-hant/docs/client/campus-sub-apps/)
- [更新與熱更新](/zh-hant/docs/client/updates/)
- [元件](/zh-hant/docs/client/components/)
- [雲控](/zh-hant/docs/client/cloud-control/)
