---
title: "宣言的 UI（SDUI）"
description: "spec から Widget への描画、部品一覧、JS による生成"
sidebar:
  order: 19
  label: "宣言的 UI"
---

`lib/core/ui/sdui/` は JSON ツリー（spec）をアプリのデザインシステムで実際の Widget に変換する宣言的 UI ランタイムです。

プラグインシステムから独立しており、レンダラーは生成元を問わず spec だけを扱います。次のような生成方法があります。

- Dart で繰り返し使うカードの形をデータ化
- リモート設定で文書を配信し、アプリ更新なしで一部のレイアウトを調整
- fjs サンドボックス内のスクリプト（[更新](/ja/docs/client/updates/)）

## 責務の境界

| 項目 | SDUI が扱うもの | 対象外 |
|---|---|---|
| 描画 | 一覧にあるノード | 任意の Flutter Widget |
| スタイル | トークン (`'md'` / `'primary'` / `'titleLarge'`) | 具体値、色値、文字サイズ |
| 操作 | アクション名とデータ (`{'type':'navigate','route':...}`) | コールバック、クロージャー、Dart コード |
| 機能 | なし | 通信、ファイル、ナビゲーション、認証情報 |

spec は関数を持たず、副作用を直接起こせないデータです。副作用は名前付きアクションで表現し、実行可否と実行方法をホストの `AppSduiActionSink` に委ねます。

## 文書構造

```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "光熱費" },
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

- `sdui`: バージョン。不一致は互換性を推測せず拒否
- `root`: ルートノード。文書自体を単一ノードにしてもよい
- `data`: 文書と共に配信する静的データ。バインド先の最終候補
- 構造キーは `type` と `children`、制御キーは `$` で始まり、残りはコンポーネントの prop

## 制御キー

| キー | 効果 |
|---|---|
| `$each` | 集合に対してノードを反復し要素を `item`、添字を `index` に束縛 |
| `$as` / `$index` | 上の束縛名を変更 |
| `$when` | 偽ならノード全体を描画しない |
| `$key` | 反復時に一貫した識別子を使い再構築時の状態消失を防止 |
| `$slot` | 複数スロットを持つ部品の名前付き子スロット |

文字列の `{{path}}` はテキスト補間です。`{"$state": "path"}` は数値や真偽値など元の型を保持します。解決順は `$each` のローカル変数、実行時の `AppSduiStore`、spec の `data` です。

## コンポーネント一覧

| 分類 | コンポーネント |
|---|---|
| レイアウト | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| 内容 | `text` `icon` `image` `badge` |
| 操作 | `button` `iconButton` `chip` `buttonRow` |
| コンテナーと行 | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| フォーム | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| フィードバック | `loading` `empty` `error` `progress` |

各部品は既存のファサード（`AppSurfaceCard`、`AppDataRow`、`AppFilledButton`、`AppSkin.button` など）に対応します。3 種類のデザインで外観、押下フィードバック、busy/enabled の規約をデザインシステムが提供し、spec から迂回できません。

`appSduiComponentReference()` は検証器と同じ記述子から各 prop の型と値を含む機械可読リストを作り、描画との差異を防ぎます。

`list` / `grid` の `items` はテンプレートで遅延読み込みします。`$each` は一括展開なので短い集合に適します。

## フォーム

`name` 付きフィールドは `AppSduiStore` を直接読み書きします。入力でストアが更新・通知され、ツリーを再構築します。同じ画面の `{{path}}` は同じフレームで変わり、生成元への再計算要求は不要です。

`form` と `submitButton` は Flutter の `Form` で検証します。送信時の payload にストアのスナップショット `values` が入ります。

## アクション

```json
{ "type": "button", "label": "支払い",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

- `set` / `merge` / `reset` はレンダラーが内部で処理し、ストアのみ変更します。
- 他はホストの `AppSduiActionSink` に渡します。画面遷移はホストの `pushGuarded` / `goGuarded` に限定し、spec が直接ルートを操作することはできません。
- `action` は長さに上限のある配列で順次実行できます。
- 部品が選択や入力の直後に chip の `selected`、フィールドの `value`、送信時の `values` を payload に統合します。予測は不要です。
- sink がなければ何も起きず、プレビューで自由に操作できます。

## 画像

標準では許可されたプレフィックスで始まり `..` を含まない同梱アセットのみ使用できます。ネットワーク画像はホストで `AppSduiImagePolicy(allowNetwork: true)` を指定し、`https` のみ許可します。CDN の制限には `networkValidator` を渡します。拒否時は issue を報告して代替アイコンを表示します。

## エラー時の挙動

`AppSduiLimits` は深さ 32、ノード 4096、子要素 512、テキスト 8192 文字、spec 1 MB、スクリプト 512 KB、`$each` 512 回、リスト 2000 項目が上限です。

| 条件 | 処理 |
|---|---|
| 構造の不備（バージョン、`type` 欠落、上限超過、非 JSON 値） | 文書全体を拒否し issue 一覧を返す。`AppSduiDocument` が `fallback` を描画 |
| 未登録部品 | issue を出し該当ノードだけ省略または代替表示 |
| 未宣言 prop、型の違い、不明な token | issue を出し該当 prop に代替値を使用 |
| バインド先が不明 | 空文字で補間。`$each` では issue を出し省略 |

構造エラーは拒否し、意味上の誤りは部分的に処理を続けます。すべての issue は安定した `AppSduiIssueCodes` で `onIssue` に渡します。配布版では任意、生成元の開発中は必ず接続します。

`AppSduiView.validate` は標準でマウント時にツリー全体をカタログと 1 回照合します。描画時だけ報告するには無効にします。

## JS による生成

`core/scripting/sdui_js_prelude.dart` → ES モジュール `luotopia:sdui`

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

`AppSduiJsRenderer` が実行し `AppSduiSpec` を出力します。更新用パーサーやエージェントのスクリプトツールと同じサンドボックスで `JsBuiltinOptions.none()`（fetch / fs / timers なし）、`initWithoutBridge()`（Dart ブリッジなし）、メモリ 32 MB、スタック 512 KB、呼び出しごとに新しいエンジンと強制タイムアウトを使います。

`render(input)` は入力だけからレイアウトを計算する純粋関数です。ホストの通信や認証情報へのアクセスには別の層で機能ブリッジを設計する必要があります。

`AppSduiJsFailure` はエンジン利用不可・タイムアウト（代替処理）、スクリプトエラー（作者に詳細を返す）、spec 拒否（実行成功だが現行版で描画不可）を区別します。

## 部品の追加

1. `app_sdui_components_*.dart` に builder と記述子（prop 型、子の数、必須項目）を追加します。
2. JS で使う場合は prelude にも builder を追加します。`sdui_js_prelude_test.dart` が不一致を検出します。
3. 業務部品は `core/ui` に置かず、機能のカタログに登録してコア一覧に `merge` します。

## 関連項目

[ミニアプリ](/ja/docs/client/campus-sub-apps/) · [更新](/ja/docs/client/updates/) · [UI](/ja/docs/client/components/) · [リモート設定](/ja/docs/client/cloud-control/)
