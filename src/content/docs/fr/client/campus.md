---
title: "Développement du campus"
description: "Applications du campus, authentification et WebView"
sidebar:
  order: 10
  label: "Développement du campus"
---

L’entrée se trouve dans `features/pages/campus/`. Chaque dossier `lib/features/pages/campus/sub_apps/<name>/` représente un service réel. Regroupez les utilitaires avec leur service. Voir [répertoire](/fr/docs/client/campus-sub-apps/), [sessions WHU](/fr/docs/client/campus-whu-auth/) et [WebView](/fr/docs/client/webview/).

## Mise en œuvre
Distinguez lectures et changements distants. Vérifiez et renouvelez la session avec `whu_auth`, convertissez les réponses dans data et gérez chargement, absence de données, erreur et déconnexion. Livrez ensemble route et entrée de grille.

| Fonction | Répartition |
|---|---|
| Emploi du temps personnel | Accès direct, aucun cookie transmis au serveur |
| Salles et référentiels | Interface et API facultative `campus/*` |
| Cartes, places et sports | Session locale et WebView, aucun stockage du mot de passe côté serveur |
| Avis | Synchronisation minimale avec identity et course_review |
| Aperçu du bus | `CampusBusCard` et préférences locales |
| Paquets et scripts | Site officiel indépendant de `system` |

## Bus
Dans `campus_page.dart`, définissez `showBusPreview = layout.showBusPreviewCard`. Si vrai, ajoutez `bus` à `excludedAppIds`. Sinon affichez son icône sauf dans `hiddenAppIds`. Ne conditionnez pas l’aperçu à la connexion. Placez le réglage sous les cartes météo et bus, au-dessus de la barre d’édition.
