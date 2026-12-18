---
title: "Questions fréquentes"
description: "Importation, paiements, rappels et mises à jour"
sidebar:
  order: 11
  label: "FAQ"
---

## Échec de l’importation ou accueil vide
Vérifiez la connexion WHU, l’accès aux services universitaires et le CAPTCHA. En maintenance, réessayez plus tard. Sinon, reconnectez-vous. Importez un [emploi du temps](/fr/docs/user/timetable/) ou ajoutez un [événement](/fr/docs/user/schedule/). Vérifiez plage visible, transparence et fond dans Accueil et Apparence.

## Rappels absents
Autorisez les notifications, vérifiez les rappels et les restrictions de batterie. Sur Android, activez aussi le canal concerné et les alarmes exactes.

## Paiements et dossiers hospitaliers
Rouvrez le code de paiement de la carte sans utiliser de capture. Vérifiez l’heure, la connexion WHU et la version web éventuelle. Pour les rendez-vous, paiements ou factures manquants, actualisez les scripts dans **Paramètres → Mises à jour à chaud** et vérifiez la connexion WHU.

> [!WARNING]
> Après un paiement via l’IA, patientez une minute. Si la commande `{orderNo}` reste en attente, vérifiez commande et solde dans les paiements des charges ou du réseau. **Ne payez pas deux fois.** Fermer la caisse sans payer clôt la demande. Vérifiez l’absence de paiement avant de recommencer.

## Erreurs de l’IA
Vérifiez adresse API, clé, modèle et réseau indépendamment du compte Luotopia. Autorisez le micro. Téléchargez Whisper dans **IA → Lecture audio** ou configurez une clé temps réel OpenAI ou DashScope. Une clé compatible peut être réutilisée.

## Changement d’appareil et mots de passe
Exportez les cours en JSON Luotopia puis importez le fichier sur le nouvel appareil. Réimportez les notes. Les événements n’ont pas de sauvegarde en ligne fiable. Retrouvez le forum avec le même compte. Les sessions WHU restent locales. Le mot de passe Luotopia va uniquement au service de connexion et la clé IA au fournisseur choisi.

## Services introuvables
Connectez-vous à Luotopia et activez Forum dans Général → Navigation. Vérifiez aussi les cours pour les avis et le serveur personnalisé. Emprunts affiche les échéances, Réservations gère les places. La [carte du bus](/fr/docs/user/campus/) remplace son icône. Maintenez une icône pour régler l’aperçu ou réafficher le bus.

## Mises à jour et installation
Vérifiez l’accès à `www.whu.sb` puis ouvrez **Paramètres → À propos → Rechercher les mises à jour**. Le site fournit les paquets. Sans version stable, exclure les bêtas incluses par défaut peut faire échouer la recherche. Voir les [téléchargements](/fr/download/) pour les paquets non signés et les Mac ou [TestFlight](/fr/docs/user/testflight/) sur iPhone et iPad.

Tirez vers le bas dans Mises à jour à chaud pour récupérer les scripts absents. Ils actualisent les analyseurs indépendamment de l’APK. En cas d’échec, les scripts intégrés restent disponibles avec des fonctions parfois limitées.

## VPN
Le proxy interne ne nécessite aucune permission supplémentaire. Le mode système expérimental exige une autorisation VPN sur Android ou iOS, wintun.dll et les droits administrateur sous Windows ou le proxy HTTP système sous macOS. Si la vérification SMS ou TOTP expire, reconnectez-vous et demandez un nouveau code.
