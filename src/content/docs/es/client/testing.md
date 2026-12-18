---
title: "Pruebas"
description: "Estrategia y directorios de pruebas de Flutter"
sidebar:
  order: 16
  label: "Pruebas"
---

## Ejecución

```bash
cd app
flutter test
# Ejemplos por directorio
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Prefiere `flutter test`. `dart test` puede fallar por dependencias de UI.

| Nivel | Cobertura |
|---|---|
| Unitario | Reglas de dominio, conversiones Dart, GPA y versiones |
| Widget | Carga, estado vacío y errores |
| Integración | Opcional, con red simulada. En `integration_test/` hay pruebas básicas, de streaming de IA y de voz |

Usa `ProviderContainer` para ViewModel y Notifier. Simula `whu_auth` y Dio. Evita probar detalles internos de `api_client` generado. Con animaciones continuas como `AppLoadingIndicator`, `pumpAndSettle` puede no terminar. Usa `pump` con límite de tiempo o un mock.

## Ejemplos

| Ruta | Cobertura |
|---|---|
| `test/features/hot_update/` | Firma del manifiesto y JSON canónico |
| `test/features/app_update/` | Comparación de versiones |
| `test/features/campus/` | Exclusiones de cuadrícula y diseño |
| `test/features/item_detail/` | Actividades y animaciones |

[Estado](/es/docs/client/state-management/) · [Arquitectura](/es/docs/client/architecture/) · [Actualizaciones](/es/docs/client/updates/)
