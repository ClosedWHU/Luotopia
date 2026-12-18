---
title: "Répertoire du campus"
description: "Dossiers des services, partage et migration"
sidebar:
  order: 12
  label: "Répertoire du campus"
---

## Organisation
Les chemins partent de `app/lib/`. Dans `features/pages/campus/`, consultez le README, `presentation/pages/campus_page.dart` pour la grille et les aperçus et `sub_apps/` pour les services. Les données et cartes de bus sont dans `features/campus_bus/`. Gardez un dossier par service avec ses utilitaires.

## sub_apps
| Dossier | Service |
|---|---|
| `timetable/` | Horaires, modification, WakeUp et `course_import/` |
| `score/` | Notes et relevés |
| `study_status/` | Progression universitaire |
| `empty_classroom/` | Salles libres |
| `seat_reservation/` | Places en bibliothèque |
| `sports_reservation/` | Installations sportives |
| `lepao/` | Historique, parcours et envois Lepao |
| `luojia_ecard/` | WebView de la carte |
| `water_control/` | Code de fontaine |
| `school_net/` | Réseau et facturation |
| `medical_service/` | Rapports médicaux et scripts actualisables |
| `calendar/` | Calendrier universitaire |
| `email/` | Courriel universitaire |
| `messages/` | Messages |
| `bus/` | Page complète du bus |
| `zhihui_luojia/` | WebView Smart Luojia |
| `library/` | Prêts OPAC et échéances |
| `vpn/` | aTrust via `flutter_sangfor_atrust`, `flutter_sangfor` limité au proxy HTTP interne |
| `water_electric_fee/` | Eau, électricité et paiements |
| `campus_map/` | Cartes vectorielles et satellite, points d’intérêt, bus et vélos |
| `major_info/` | Filières et programmes |
| `dining/` | Restauration via `features/dining/` |
| `chaoxing/` | Cours, présences et vidéos Chaoxing |
| `cs_eban/` | Distinctions CS Yiban |
| `cg/` | Cours et TP Xiji |
| `ebike/` | Vélos Zhiyin et Mango |

`gridApps` et les préférences déterminent l’ordre et les identifiants. Ajoutez les couches utiles uniquement. Placez pages, widgets et ViewModels dans presentation, modèles et contrats dans domain, services, adaptateurs et implémentations dans data.

## Code partagé
Réutilisez `features/whu_auth/`, `features/luotopia_auth/`, `features/hot_update/`, `features/components/wallpaper/`, `shared/presentation/widgets/app_web_view_page.dart`, `shared/domain/` et `shared/data/`. Le code partagé ne doit jamais dépendre d’une application précise.

## Migration
| Ancien | Nouveau |
|---|---|
| `features/components/course_import/...` | `.../sub_apps/timetable/course_import/...` |
| `.../campus/presentation/pages/campus_timetable_page.dart` | `.../sub_apps/timetable/...` |
| `.../campus/presentation/pages/score_page.dart` | `.../sub_apps/score/...` |
| `.../campus/data/whu_score_service.dart` | `.../sub_apps/score/data/...` |

## Ajouter un service
Implémentez `sub_apps/<name>/`, ajoutez l’entrée et enregistrez `app_route_paths.dart` et `campus_*_routes`. Actualisez les imports et conservez les liens profonds. Pour les scripts distants, actualisez `ParserNames` et le [manifeste du site](/fr/docs/client/updates/).
