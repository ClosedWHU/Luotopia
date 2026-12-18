---
title: "Développement du client"
description: "Référence du client Flutter"
sidebar:
  order: 0
  label: "Vue d’ensemble"
---

Le client Flutter de `app/` utilise Riverpod, Material 3 et go_router. Utilisez le chargement M3E et `showAppSnackBar*` racine. Les requêtes métier utilisent Bearer sans HMAC global. Conservez les sessions WHU localement dans `whu_auth`. La météo provient des fournisseurs et les mises à jour de `www.whu.sb`. La documentation publique couvre contrats et limites techniques.

[Guide utilisateur](/fr/docs/user/)

| Sujet | Guide |
|---|---|
| Lancer Flutter et connecter le serveur | [Environnement de développement](/fr/docs/client/setup/) |
| MVVM par fonctionnalité et Riverpod | [Architecture](/fr/docs/client/architecture/) |
| Dossiers, responsabilités et dépendances | [Arborescence](/fr/docs/client/project-structure/) |
| Couches, dépendances et migrations | [Conventions Flutter](/fr/docs/client/feature-architecture/) |
| Providers, ViewModels et Notifiers | [Gestion d’état avec Riverpod](/fr/docs/client/state-management/) |
| Material 3, thèmes et messages | [Interface et composants](/fr/docs/client/components/) |
| Cibles natives, HarmonyOS et grands écrans | [Plateformes](/fr/docs/client/multi-platform/) |
| JWT Luotopia, sessions WHU et serveur personnalisé | [Authentification et comptes](/fr/docs/client/auth/) |
| Dio, JWT Bearer et customServerUrl | [Intégration API](/fr/docs/client/api-integration/) |
| Applications du campus, authentification et WebView | [Développement du campus](/fr/docs/client/campus/) |
| Intégrer CAS et les autorisations universitaires | [Sessions universitaires WHU](/fr/docs/client/campus-whu-auth/) |
| Dossiers des services, partage et migration | [Répertoire du campus](/fr/docs/client/campus-sub-apps/) |
| Intégrer AppWebViewPage | [Guide WebView](/fr/docs/client/webview/) |
| Services disponibles et travaux en cours | [Carte des fonctionnalités](/fr/docs/client/features/) |
| Paquets et scripts JavaScript signés | [Mises à jour](/fr/docs/client/updates/) |
| Tests Flutter et périmètre | [Tests](/fr/docs/client/testing/) |
| Anciens protocoles, chemins et comportements du client | [Migrations](/fr/docs/client/removed-and-migrated/) |
| Fonctions, paramètres et ciblage | [Configuration distante](/fr/docs/client/cloud-control/) |
| Afficher des spécifications JSON, lier les données et créer des interfaces en JavaScript | [Interface déclarative (SDUI)](/fr/docs/client/sdui/) |
