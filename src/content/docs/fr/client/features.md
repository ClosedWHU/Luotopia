---
title: "Carte des fonctionnalités"
description: "Services disponibles et travaux en cours"
sidebar:
  order: 14
  label: "Carte des fonctionnalités"
---

## Campus
Consultez `app/README.md` et le [répertoire](/fr/docs/client/campus-sub-apps/). Chemins relatifs à `features/pages/campus/sub_apps/`.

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

## Autres modules
| Chemin | Fonction |
|---|---|
| `ecard_paycode`, `campus_bus`, `weather` | Codes de paiement, arrivées et météo |
| `pages/list`, `item_editor`, `item_detail` | Événements et rappels |
| `pages/ai`, `lib/toolkit` | Conversations, dictée en direct et passage en caisse pour charges ou réseau |
| `features/course_space`, `features/social` | Collaboration par groupe, abonnements, blocages et messages privés |
| `features/account_center` | Adaptateurs d’identifiants |
| `pages/settings` | Fond d’écran et thème |
| `features/app_update`, `features/hot_update` | Site officiel, `GET /api/releases/latest` et `/hot-update/manifest.json` |
| `core/cloud_control`, `core/config/sub_app_config.dart` | Activation des fonctions |

## En cours
`features/forum/` comprend listes, publications, notifications, publications personnelles et modération. Son onglet est masqué par défaut. Les cours en auditeur libre n’ont pas d’entrée propre. Le partage et les horaires évoluent. Livrez les nouveaux services avec route, entrée, interface, données et erreurs.
