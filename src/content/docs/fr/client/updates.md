---
title: "Mises à jour"
description: "Paquets et scripts JavaScript signés"
sidebar:
  order: 15
  label: "Mises à jour"
---

| | Paquets | Analyseurs |
|---|---|---|
| Module | `features/app_update` | `features/hot_update` |
| Source | `GET /api/releases/latest` | `/hot-update/manifest.json` |
| Validation | APK et paquets publics | Ed25519, somme de contrôle et tests isolés |

Les deux utilisent directement le site indépendamment du domaine `system` du serveur sur le port 6262.

## Paquets
Utilisez **Paramètres → À propos → Rechercher les mises à jour** ou le rappel au démarrage. L’option `receivePrereleaseUpdates` active par défaut ajoute `?prerelease=1`. Si elle est désactivée sans version stable, `not_found` entraîne un échec. Voir [migration](/fr/docs/client/removed-and-migrated/).

## Scripts
`DefaultScripts` fournit les secours intégrés. Téléchargez, vérifiez la signature, testez en environnement isolé et mettez en cache sur disque. Sans cache ni secours, `getScript` renvoie une chaîne vide sans exception. Les paramètres indiquent l’absence locale et la version distante. Pour tout nouveau `ParserNames`, prévoyez un secours ou gérez son absence. Excluez clés privées et scripts complets des documents publics.
