---
title: "Configuration distante"
description: "Fonctions, paramètres et ciblage"
sidebar:
  order: 18
  label: "Configuration distante"
---

## Priorité
`core/cloud_control/` récupère les paramètres sans publication. Les règles `user_id` priment sur `role`, puis sur les valeurs par défaut. Un rôle simple comme `admin` relève de `permission`. Un nom comme `beta:cohort_a` précise le groupe. Utilisez `_defaults.dart` si le serveur est inaccessible.

## Modules
Dans `lib/core/cloud_control/`, consultez le README et `cloud_control_{api,controller,cache,keys,models,defaults,platform,providers}.dart`. Gérez les règles dans `features/admin/presentation/cloud_control/`. `lib/core/config/sub_app_config.dart` expose les clés via `subAppConfigProvider`.

| Clé | Usage |
|---|---|
| `subapp.*` | Entrées Campus comme bus, dining, ebike et courseSharing |
| `courseSharing.*` | Paramètres de fonctionnalité |
| `developer.channel` | Outils de développement en version stable, désactivés par défaut. Accordez-les par rôle ou utilisateur sans donner les droits administrateur. |

Vérifiez `subAppEnabledProvider(<id>)` avec `SubAppIds.*` et les [indicateurs ohos](/fr/docs/client/multi-platform/).
