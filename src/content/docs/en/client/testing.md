---
title: "Testing"
description: "Flutter tests and coverage areas"
sidebar:
  order: 16
  label: "Testing"
---

## Commands

```bash
cd app
flutter test
# Selected test suites
flutter test test/features/hot_update/
flutter test test/features/campus/
```

Prefer `flutter test`. Flutter UI dependencies can break `dart test`.

## Strategy
- Unit-test domain rules, pure Dart conversions, GPA and version comparisons. Avoid testing generated `api_client` internals.
- Exercise loading, empty and error states in widget tests. For continuous animations like `AppLoadingIndicator`, use bounded `pump` calls or mocks. `pumpAndSettle` may never return.
- Use `ProviderContainer` for ViewModels and Notifiers, mock `whu_auth` and Dio. Optional `integration_test/` suites cover smoke tests, AI streaming and voice.

## test/features/
| Directory | Coverage |
|---|---|
| `hot_update/` | Manifest signature and canonical JSON |
| `app_update/` | Version comparison |
| `campus/` | Grid exclusions and layout |
| `item_detail/` | Items and animations |
