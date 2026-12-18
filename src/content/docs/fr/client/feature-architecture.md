---
title: "Conventions Flutter"
description: "Couches, dépendances et migrations"
sidebar:
  order: 4
  label: "Conventions"
---

## Organisation
Utilisez `lib/app/` pour routes et structure, `core/` pour clients, configuration, traductions et thèmes, `shared/` pour l’interface commune et `toolkit/` pour les outils. Placez la logique métier dans `features/<name>/` indépendamment des pages.

1. La présentation appelle `data/*_repository.dart` sans chemins API intégrés. Data gère DTO et stockage. Domain contient entités, état et règles sans Dio, OpenAPI ni widgets Flutter.
2. Utilisez `luotopiaBaseDioProvider` de `core/api/luotopia_http.dart` pour accès anonyme et connexion, `dioProvider` ou OpenAPI de `core/api/api_providers.dart` pour le métier et `package:http` avec `AppConfig.siteBaseUrl` pour le site. Seul `apiBaseUrl` accepte `customServerUrl`.
3. Visez moins de 400 lignes par page. Extrayez widgets et Notifiers et utilisez [showAppSnackBar](/fr/docs/client/components/).

## Toolkit
Les adaptateurs de `toolkit/data` réutilisent data et domain des fonctionnalités. Les pages passent par `toolkit/application` pour les fournisseurs et le moteur, et par `toolkit/data/payment_checkout_vault.dart` pour la caisse. Gardez les identifiants dans `credentials/` et les intégrations comme Apple Shortcuts dans `upstream/`.

Les paquets locaux de `packages/` incluent `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge` et `luotopia_toolkit_virtual_cli`. Le cœur de l’agent reste indépendant de Flutter.

## Migration
Les fonctionnalités autonomes comprennent forum, course_review, course_space, social, account_center, dining, app_update, hot_update et weather. La restauration utilise une entrée légère et la météo partage sa carte. L’IA reste dans `features/pages/ai`. Suivez le [répertoire du campus](/fr/docs/client/campus-sub-apps/) et réexportez pour préserver les imports pendant la migration.

- [x] Origine API unifiée, clients Dio distincts, modèles d’authentification isolés, forum et avis autonomes, mises à jour hors Dio métier.
- [ ] Filtrer OpenAPI par étiquette et terminer profils et couvertures.

## Modèle
```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # facultatif
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
