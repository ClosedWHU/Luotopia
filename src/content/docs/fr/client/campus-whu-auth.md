---
title: "Sessions universitaires WHU"
description: "Intégrer CAS et les autorisations universitaires"
sidebar:
  order: 11
  label: "Sessions WHU"
---

## Passerelle d’authentification
Les pages de `lib/features/pages/campus/` utilisent `lib/features/whu_auth/`. Réutilisez sa WebView, ses cookies, redirections et renouvellements. L’importation des cours relève de `sub_apps/timetable/course_import/`.

1. L’utilisateur se connecte dans la page intégrée du compte WHU. L’application conserve le cookie CAS et l’échange contre une session universitaire.
2. Vérifiez la connexion avant le chargement. Orientez les utilisateurs déconnectés vers le compte WHU. Demandez à la passerelle une session autorisée pour les autres.
3. Transmettez la session au service de données indépendant de la page. **Fermez-la systématiquement après usage.**

## Services de consultation
Pour les notes, passez par la passerelle, récupérez les résultats et convertissez-les en modèles. Les emplois du temps deviennent des cours locaux pour l’accueil et les listes sans modifier le dossier universitaire. Appliquez ce modèle aux salles, catalogues et ressources.

Réservez Campus à la navigation, les pages et ViewModels aux interactions et états, domain aux règles et data aux requêtes et à l’analyse. Gardez les modèles privés sur place et déplacez les modèles communs dans `shared`.

## Services interactifs
Pour les réservations, paiements par carte et futurs renouvellements de prêts, affichez état distant et conséquences. Confirmez les changements, bloquez les doubles envois, séparez lectures et écritures puis rechargez l’état après soumission. N’enregistrez jamais un succès avant confirmation. Expliquez les échecs et proposez un nouvel essai ou une sortie sûre.

Le ViewModel distingue chargement initial, disponibilité, envoi, actualisation après succès, échec et expiration de session.

## Vérifications
Identifiez les besoins CAS ou universitaires. Enregistrez l’entrée et la route. Définissez un modèle minimal, réutilisez ou créez le service et traitez déconnexion, chargement, résultat vide, erreur et succès. Vérifiez la fermeture des sessions et séparez les règles métier des jetons.

## Erreurs
Proposez la connexion si nécessaire et une nouvelle authentification si CAS expire ou si l’autorisation échoue. Distinguez requête en échec, retour de page de connexion, format inattendu et champs modifiés. N’exposez aucun cookie ou identifiant dans les journaux ou l’interface.
