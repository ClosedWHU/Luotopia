---
title: "Comptes"
description: "Connexion à WHU et à Luotopia"
sidebar:
  order: 3
  label: "Comptes"
---

## Compte WHU

Ouvrez **Paramètres → Compte WHU**, connectez-vous et suivez les instructions d’association. Vous pourrez consulter votre faculté, filière et classe, réassocier le compte ou vous déconnecter. Ce compte donne accès aux emplois du temps, notes, suivi des études, réservations, sports, carte électronique, courriels, messages et services hospitaliers. La carte et Smart Luojia ouvrent les pages avec la session locale. Les identifiants et cookies universitaires restent sur l’appareil et ne sont jamais envoyés aux serveurs Luotopia.

## Compte Luotopia

1. Ouvrez **Paramètres → Compte Luotopia** pour le forum, les avis et les services en ligne. La connexion passe par Luotopia.
2. Saisissez un nom ou une adresse électronique et votre mot de passe. À l’inscription, prévoyez au moins trois caractères pour le nom et six pour le mot de passe. L’adresse est facultative. Le serveur définit les domaines acceptés, souvent `@whu.edu.cn`.
3. Effectuez la vérification demandée (CAPTCHA, second facteur ou clé d’accès). Gérez ici votre profil, la sécurité, les identifiants API et les sessions, y compris la déconnexion à distance.

### Identifiants des données ouvertes

Tout compte Luotopia peut demander la lecture. Associez votre identité WHU pour modifier les suggestions de repas. Dans l’application, ouvrez **Paramètres → Compte Luotopia → [Identifiants API](https://luotopia.whu.sb/settings/luotopia-auth/api-credentials)**. Choisissez les données et droits, créez les identifiants et conservez la clé et le secret affiché une seule fois. La gestion se fait uniquement dans l’application. Le renouvellement et la révocation sont immédiats.

Envoyez `X-Api-Key` et `X-Api-Secret` avec `GET https://data.whu.sb/v1/me` pour consulter droits, identité associée, quotas et consommation. Voir les [exemples](/fr/open-data/).

### Autres comptes

**Paramètres → Autres comptes** indique l’état des identifiants, stockés séparément. Sept adaptateurs de `features/account_center/` couvrent WHU CAS, Luotopia, Coremail, le VPN aTrust, les vélos Zhiyin et Mango et la connexion sociale Ham. Les TP Xiji, les distinctions CS Yiban, la course Lepao, les cours et présences Chaoxing et les déclarations de véhicules utilisent leurs propres espaces de stockage sur cette page.

## Avis sur les cours
Pour publier un [avis](/fr/docs/user/campus/), connectez-vous à Luotopia et [vérifiez votre inscription](/fr/docs/user/scores/) avec un jeton WHU à usage unique. Les cookies restent locaux.
