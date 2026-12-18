---
title: "Interface declarativa (SDUI)"
description: "Da árvore JSON a widgets, catálogo e geração em JS"
sidebar:
  order: 19
  label: "Interface declarativa"
---

`lib/core/ui/sdui/` converte uma árvore JSON (spec) em widgets do sistema de design. A árvore pode vir de Dart para cartões repetidos, da configuração remota para mudar um layout sem publicar outra versão ou de scripts no sandbox fjs. O renderizador só conhece o spec e funciona sem plugins.

## Limites

| | Aceita | Exclui |
|---|---|---|
| UI | Nós do catálogo | Widgets arbitrários |
| Estilo | Tokens como `md`, `primary`, `titleLarge` | Medidas, cores e tamanhos literais |
| Interação | Ação com dados (`{'type':'navigate','route':...}`) | callbacks, closures, Dart |
| Permissões | Nenhuma | Rede, arquivos, navegação e credenciais |

O spec contém só dados. Os efeitos são expressos por ações nomeadas. O hospedeiro decide se vai executá-las e como por meio de `AppSduiActionSink`.

## Documento

```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "Água e luz" },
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

- `sdui`: versão exata obrigatória no documento.
- `root`: nó raiz. Um nó avulso também é aceito.
- `data`: dados estáticos de reserva.
- `type` + `children`: estrutura do nó. O prefixo `$` indica controle. O restante são propriedades do componente.

## Controle e vinculação

| Chave | Efeito |
|---|---|
| `$each` | Repete o nó por elemento com `item` e `index` |
| `$as` / `$index` | Altera os dois nomes |
| `$when` | Omite o nó se for falso |
| `$key` | Mantém a identidade e o estado ao reconstruir |
| `$slot` | Seleciona uma posição filha nomeada |

`{{path}}` interpola texto. `{"$state": "path"}` preserva o tipo para números e booleanos. Ordem de busca: variáveis locais de `$each` → `AppSduiStore` → `data`.

## Catálogo

| Grupo | Componentes |
|---|---|
| Layout | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| Conteúdo | `text` `icon` `image` `badge` |
| Controles | `button` `iconButton` `chip` `buttonRow` |
| Contêineres e linhas | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| Formulários | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| Estado | `loading` `empty` `error` `progress` |

As fachadas `AppSurfaceCard`, `AppDataRow`, `AppFilledButton`, `AppSkin.button` e outras preservam a aparência, o retorno ao toque e os estados busy/enabled dos três estilos visuais. `appSduiComponentReference()` gera a referência de tipos e valores com os mesmos descritores do validador.

`list` / `grid` com `items` carregam o modelo sob demanda. `$each` expande tudo de uma vez e serve para coleções curtas.

## Formulários

Os campos com `name` leem e gravam diretamente em `AppSduiStore`. A notificação reconstrói a árvore e atualiza `{{path}}` no mesmo quadro sem chamar o produtor novamente. `form` + `submitButton` usam a validação de `Form` do Flutter e enviam uma cópia do estado em `values`.

## Ações

```json
{ "type": "button", "label": "Pagar",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

- `set`, `merge`, `reset` só alteram o estado interno.
- As demais ações vão para `AppSduiActionSink`. O hospedeiro navega com `pushGuarded` / `goGuarded`. Sem receptor, as ações externas não têm efeito na prévia.
- `action` aceita uma lista limitada executada em ordem. Cada componente adiciona o dado recém-gerado: `selected` (chip), `value` (campo), `values` (envio).

## Imagens

Por padrão só são permitidos recursos incluídos com prefixo autorizado e sem `..`. Para imagens externas ative `AppSduiImagePolicy(allowNetwork: true)`. Só é permitido HTTPS. Restrinja CDNs com `networkValidator`. A rejeição gera um aviso e mostra um ícone de reserva.

## Erros

`AppSduiLimits`: profundidade 32, 4096 nós, 512 filhos por nó, 8192 caracteres por texto, spec de 1 MB, script de 512 KB, 512 repetições de `$each` e 2000 itens por lista.

| Problema | Resposta |
|---|---|
| Versão incorreta, falta `type`, limites excedidos ou dados incompatíveis com JSON | Rejeição total e lista de erros. `AppSduiDocument` mostra `fallback`. |
| Componente desconhecido | Avisar e omitir ou substituir esse nó |
| Propriedade não declarada, tipo ou token incorreto | Avisar e usar o valor de reserva |
| Caminho não resolvido | Texto vazio. `$each` avisa e omite |

Conecte `onIssue` durante o desenvolvimento do produtor. É opcional em produção. Os códigos de `AppSduiIssueCodes` são estáveis. `AppSduiView.validate` verifica toda a árvore uma vez na montagem. Desative para receber apenas erros de renderização.

## Produtores JS

`core/scripting/sdui_js_prelude.dart` oferece o módulo ES `luotopia:sdui`.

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

`AppSduiJsRenderer` produz `AppSduiSpec`. Como os scripts de atualização e do agente, usa `JsBuiltinOptions.none()` (sem fetch, fs ou timers), `initWithoutBridge()` (sem ponte Dart), 32 MB de memória, pilha de 512 KB, novo motor por chamada e tempo limite rígido.

`render(input)` é pura. Só calcula o layout com os dados recebidos. Acesso à rede ou a credenciais exige outra ponte autorizada separadamente.

`AppSduiJsFailure` distingue motor indisponível ou tempo esgotado (usar reserva), erro do script (devolver detalhes ao autor) e spec rejeitado (o script funcionou, mas a saída é incompatível).

## Adicionar componentes

1. Registre o construtor e o descritor de tipos, quantidade de filhos e campos obrigatórios em `app_sdui_components_*.dart`.
2. Para JS adicione um construtor ao preâmbulo. `sdui_js_prelude_test.dart` detecta diferenças.
3. Registre componentes de negócio no módulo e combine catálogos com `merge`. Mantenha `core/ui` para componentes genéricos.

[Catálogo do campus](/pt/docs/client/campus-sub-apps/) · [Atualizações](/pt/docs/client/updates/) · [Componentes](/pt/docs/client/components/) · [Configuração remota](/pt/docs/client/cloud-control/)
