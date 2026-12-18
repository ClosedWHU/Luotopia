---
title: "Intégration API"
description: "Dio, JWT Bearer et customServerUrl"
sidebar:
  order: 9
  label: "Intégration API"
---

## Traitement des requêtes
| Composant | Comportement |
|---|---|
| Dio | `core/api/api_providers.dart`, `core/api_client/`, `packages/luotopia_course_api` pour le partage de cours |
| `features/luotopia_auth/` | `Authorization: Bearer <token>`, renouvellement et nouvel essai sur 401 |
| `luotopiaClientIdentityInterceptor` | User-Agent versionné, `X-App-Version` (1.4.0+42), `X-App-Platform` (android/ios) |
| DPoP (RFC 9449) | `core/api/dpop_interceptor.dart` signe les preuves avec une clé locale. Connexion et renouvellement lient `cnf.jkt`. Les anciens clients sans clé utilisent Bearer. |
| Altcha | `core/api/altcha_interceptor.dart` ajoute la preuve `X-Altcha` aux connexions, inscriptions et envois de codes protégés sur `luotopiaBaseDioProvider` et Dio métier. |

Aucun HMAC pour les requêtes métier. La réservation de sièges externe peut avoir sa propre signature. Utilisez `package:http` et [siteBaseUrl](/fr/docs/client/auth/#base-url) pour le site.

## Contrôle de version
Dans `core/api/upgrade_gate.dart`, `UpgradeGateInterceptor` déclenche `AppUpgradeGate.onUpgradeRequired` sur 426 pour imposer la mise à niveau. Deprecation/Sunset déclenche `onDeprecated` au plus une fois par semaine par échéance. `AppUpdateStartupTask` installe `features/app_update/presentation/upgrade_gate_binding.dart`. La recherche et l’installation passent par le site, toujours accessible.

## Dio
```dart
final baseUrl = devSettings.customServerUrl?.isNotEmpty == true
    ? devSettings.customServerUrl!
    : config.apiBaseUrl;

final dio = Dio(BaseOptions(baseUrl: baseUrl));
if (token != null) {
  dio.options.headers['Authorization'] = 'Bearer $token';
}
// QueuedInterceptor: 401 → refresh → réessayer
```

## Vérifications
En production, utilisez HTTPS, validez les JWT côté serveur et gardez les cookies dans `whu_auth`. Testez `/health`, alignez l’URL sur `server.port` et vérifiez Bearer après connexion.
