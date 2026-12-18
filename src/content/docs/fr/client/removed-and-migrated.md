---
title: "Migrations"
description: "Anciens protocoles, chemins et comportements du client"
sidebar:
  order: 17
  label: "Migrations"
---

## HMAC
Remplacez `X-Api-Sign`, `X-Api-Ts` et tout `api_secret` global intégré par HTTPS et `Authorization: Bearer <token>`. Les identifiants `X-Api-Key` et `X-Api-Secret` sont limités à une intégration utilisateur. La signature globale du corps des requêtes métier a été retirée.

## Campus
Suivez le [tableau de migration](/fr/docs/client/campus-sub-apps/). L’importation relève de `features/pages/campus/sub_apps/timetable/course_import/`. Ne recréez pas `sub_apps/course_import/` à la racine. Actualisez les imports même en présence de réexportations.

## Recherche de versions
Les versions stables et de production respectent aussi `receivePrereleaseUpdates`, actif par défaut. Voir [mises à jour](/fr/docs/client/updates/). Évitez les API privées, indicateurs de débogage et noms internes de passerelles. Ne transmettez jamais les cookies WHU à Luotopia.
