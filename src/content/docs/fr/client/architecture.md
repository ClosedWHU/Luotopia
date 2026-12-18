---
title: "Architecture"
description: "MVVM par fonctionnalité et Riverpod"
sidebar:
  order: 2
  label: "Architecture"
---

## Couches
| Couche | Responsabilité |
|---|---|
| `presentation` | Pages, widgets et ViewModels ou Notifiers orchestrent l’état de l’interface. |
| `domain` | Entités, règles et contrats de dépôt indépendants de l’interface Flutter. |
| `data` | DTO, conversions et dépôts locaux ou distants. |

Le démarrage, les routes et la structure globale relèvent de `app/`. Voir [l’arborescence](/fr/docs/client/project-structure/).

```mermaid
flowchart TB
  UI[presentation / pages]
  VM[Notifier / ViewModel]
  DOM[domain]
  DATA[data]
  CORE[core]
  UI --> VM
  VM --> DOM
  DATA --> DOM
  VM --> DATA
  UI --> CORE
```

## État
Utilisez `Notifier` ou `AsyncNotifier` avec `autoDispose` pour les pages et `Provider` ou `NotifierProvider` pour l’injection. Lisez une fois avec `ref.read`, abonnez-vous avec `ref.watch` pendant la construction. Voir la [gestion d’état](/fr/docs/client/state-management/).

## Réseau et interface
Dio dans `core/api/api_providers.dart` et OpenAPI généré dans `core/api_client` utilisent Bearer avec renouvellement sur 401. Le site utilise `http` et `AppConfig.siteBaseUrl`. Privilégiez Material 3 et M3E, les widgets partagés ou spécifiques et `showAppSnackBar*` avec `rootScaffoldMessengerKey`.
