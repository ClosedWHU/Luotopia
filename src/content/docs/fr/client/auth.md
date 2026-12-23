---
title: "Authentification et comptes"
description: "JWT Luotopia, sessions WHU et serveur personnalisé"
sidebar:
  order: 8
  label: "Authentification et comptes"
---

## Identités distinctes
| Module | Portée |
|---|---|
| `features/whu_auth/` | Cookies locaux pour cours, notes, réservations et cartes. Ne jamais les envoyer à Luotopia. |
| `features/luotopia_auth/` | Jetons d’accès et de renouvellement pour la communauté et les avis. |

## Luotopia JWT
`LuotopiaAuthRepository` gère inscription et connexion via identity. Stockez les jetons avec `core/security`. Dans `api_providers.dart`, injectez `Authorization: Bearer …`. Sur 401, appelez `refreshSession`, réessayez en cas de succès ou effacez la session en cas d’échec. Les routes `/api/v1/*` exigent une connexion sauf exception explicite.

## Base URL
- `AppConfig.apiBaseUrl` vaut `https://luotopia-api-prod.tsinbei.cn` par défaut. Définissez `LUOTOPIA_API_URL` à la compilation ou `customServerUrl` dans les options de développement. Voir [configuration](/fr/docs/client/setup/).
- `AppConfig.siteBaseUrl` reste `https://www.whu.sb` pour les versions, scripts, textes juridiques et liens.

## Sécurité
Luotopia prend en charge les clés d’accès sans mot de passe, en second facteur ou en vérification renforcée, TOTP, codes de récupération MFA, déconnexion distante, gestion des clés et secrets API et association ou dissociation Ham OAuth2.

WHU prend en charge CAS natif, TOTP, appareils fiables, datarepo et orientations médicales zyfzzd. Actualisez la session après une longue période en arrière-plan. Utilisez `AppWebViewPage` pour les cookies et en-têtes du campus. Voir [sessions WHU](/fr/docs/client/campus-whu-auth/) et [migration](/fr/docs/client/removed-and-migrated/).

> [!IMPORTANT]
> N’insérez jamais les cookies universitaires dans le corps ou les en-têtes REST Luotopia pour une collecte côté serveur.
