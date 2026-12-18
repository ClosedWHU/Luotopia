---
title: "Tests"
description: "Tests Flutter et périmètre"
sidebar:
  order: 16
  label: "Tests"
---

## Commandes

```bash
cd app
flutter test
# Suites ciblées
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Préférez `flutter test`. Les dépendances graphiques Flutter peuvent faire échouer `dart test`.

## Stratégie
- Testez unitairement les règles métier, conversions Dart, moyennes et comparaisons de versions. Évitez les détails internes de `api_client` généré.
- Testez les états de chargement, d’absence de données et d’erreur. Pour les animations continues comme `AppLoadingIndicator`, limitez la durée de `pump` ou simulez le composant. `pumpAndSettle` peut rester bloqué.
- Utilisez `ProviderContainer` pour les ViewModels et Notifiers, simulez `whu_auth` et Dio. Les suites facultatives de `integration_test/` couvrent le fonctionnement de base, les flux IA et la voix.

## test/features/
| Dossier | Couverture |
|---|---|
| `hot_update/` | Signature du manifeste et JSON canonique |
| `app_update/` | Comparaison de versions |
| `campus/` | Exclusions et disposition de la grille |
| `item_detail/` | Éléments et animations |
