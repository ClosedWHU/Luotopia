---
title: "Interface déclarative (SDUI)"
description: "Afficher des spécifications JSON, lier les données et créer des interfaces en JavaScript"
sidebar:
  order: 19
  label: "Interface déclarative"
---

## Limites
`lib/core/ui/sdui/` convertit une arborescence JSON en widgets natifs du système de conception. Dart, la configuration distante et les [scripts fjs isolés](/fr/docs/client/updates/) produisent ces spécifications sans extension.

Utilisez les composants enregistrés, les jetons de style (`md`, `primary`, `titleLarge`) et des actions nommées avec données. Les widgets arbitraires, styles bruts, rappels et code exécutable sont exclus. Seul l’hôte peut autoriser réseau, fichiers, identifiants et navigation via `AppSduiActionSink`.

## Document
```json
{
  "sdui": 1,
  "id": "water-bill-card",
  "data": { "title": "Eau et électricité" },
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

Rejetez les versions `sdui` incompatibles. Fournissez `root` ou un nœud seul. Les données statiques `data` servent de valeurs par défaut. Les nœuds utilisent `type` et `children` pour la structure, le préfixe `$` pour les contrôles et les autres clés pour les propriétés.

## Liaisons
| Clé | Effet |
|---|---|
| `$each` | Répéter avec `item` et `index` |
| `$as`, `$index` | Renommer ces liaisons |
| `$when` | Ignorer si faux |
| `$key` | Identité stable après reconstruction |
| `$slot` | Emplacement enfant nommé |

`{{path}}` produit du texte. `{"$state":"path"}` préserve le type. Résolvez d’abord les variables de boucle, puis `AppSduiStore`, puis les données du document.

## Catalogue
| Groupe | Composants |
|---|---|
| Disposition | `column` `row` `wrap` `stack` `positioned` `padding` `sized` `expanded` `spacer` `divider` `center` `align` `box` `scroll` `list` `grid` `frame` |
| Contenu | `text` `icon` `image` `badge` |
| Commandes | `button` `iconButton` `chip` `buttonRow` |
| Conteneurs et lignes | `card` `section` `cardColumn` `dataRow` `dataCard` `flatTile` `infoRow` `expansion` |
| Formulaires | `form` `submitButton` `textField` `searchField` `dropdown` `checkbox` `switchField` `radioGroup` `slider` |
| Retours | `loading` `empty` `error` `progress` |

Les composants utilisent notamment `AppSurfaceCard`, `AppDataRow`, `AppFilledButton` et `AppSkin.button`. Les trois styles conservent interactions et états occupé/actif. `appSduiComponentReference()` et la validation partagent les descripteurs. Liez `items` sur list/grid pour le rendu différé. Réservez `$each` aux petites collections.

## Formulaires et actions
Les champs nommés modifient `AppSduiStore` et actualisent les liaisons dans la même image sans rappeler le producteur. `form` et `submitButton` utilisent la validation Form de Flutter. L’envoi contient un instantané `values`.

```json
{ "type": "button", "label": "Payer",
  "action": { "type": "navigate", "route": "/campus/waterElectricFee" } }
```

`set`, `merge` et `reset` modifient l’état local. Les autres actions passent par le récepteur et restent sans effet en son absence. Utilisez uniquement `pushGuarded` ou `goGuarded` côté hôte. Les tableaux d’actions de taille limitée s’exécutent dans l’ordre. Les commandes ajoutent `selected`, `value` ou `values` aux données.

## Images
Par défaut, seuls les fichiers intégrés sous les préfixes autorisés sans `..` sont admis. Activez HTTPS avec `AppSduiImagePolicy(allowNetwork: true)` et limitez éventuellement les CDN via `networkValidator`. Un refus signale un problème et affiche une icône de secours.

## Limites et erreurs
`AppSduiLimits` autorise 32 niveaux, 4096 nœuds, 512 enfants par nœud, 8192 caractères, 1 Mo par document, 512 Ko par script, 512 itérations et 2000 éléments de liste.

- Version invalide, type absent, dépassement ou valeur hors JSON rejettent le document. `AppSduiDocument` affiche `fallback`.
- Ignorez les composants inconnus ou affichez un substitut. Les propriétés et jetons invalides prennent les valeurs par défaut. Les liaisons absentes donnent un texte vide ou ignorent `$each` avec signalement.
- Branchez `onIssue` en développement pour obtenir les codes stables `AppSduiIssueCodes`. Désactivez `AppSduiView.validate` pour omettre la validation initiale et ne signaler que les erreurs de rendu.

## JavaScript
`core/scripting/sdui_js_prelude.dart` expose `luotopia:sdui`.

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

`AppSduiJsRenderer` produit `AppSduiSpec` dans un moteur neuf à délai strict, avec 32 Mo de mémoire et 512 Ko de pile. `JsBuiltinOptions.none()` désactive fetch, fichiers et minuteries. `initWithoutBridge()` retire la passerelle Dart. Gardez `render(input)` pure. Pour `AppSduiJsFailure`, utilisez le secours si le moteur échoue ou dépasse le délai, renvoyez les erreurs de script à l’auteur et distinguez sortie refusée et échec d’exécution.

## Étendre le catalogue
Ajoutez constructeur et descripteurs des types, nombres d’enfants et champs requis dans `app_sdui_components_*.dart`. Complétez le prélude JS et vérifiez `sdui_js_prelude_test.dart`. Enregistrez les composants métier dans leur fonctionnalité et fusionnez avec le catalogue central via `merge`.
