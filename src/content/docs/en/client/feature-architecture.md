---
title: "Flutter feature conventions"
description: "Layers, dependencies and migration status"
sidebar:
  order: 4
  label: "Feature conventions"
---

## Layout
Use `lib/app/` for routing and shell, `core/` for clients, configuration, translations and themes, `shared/` for reusable UI and `toolkit/` for agent tools. Business code belongs in `features/<name>/` independently of page files.

1. Presentation calls `data/*_repository.dart` without embedding API paths. Data maps DTOs and storage. Domain contains entities, state and rules without Dio, OpenAPI or Flutter widgets.
2. Use `luotopiaBaseDioProvider` in `core/api/luotopia_http.dart` for anonymous and auth calls, `dioProvider` or OpenAPI in `core/api/api_providers.dart` for business calls, and `package:http` with `AppConfig.siteBaseUrl` for website resources. Only `apiBaseUrl` accepts `customServerUrl`.
3. Aim for fewer than 400 lines per page. Extract widgets and Notifiers and use [showAppSnackBar](/en/docs/client/components/).

## Toolkit
Adapters in `toolkit/data` may reuse feature data and domain code. Pages access providers and runtime through `toolkit/application`, with checkout handoff via `toolkit/data/payment_checkout_vault.dart`. Keep credentials under `credentials/` and integrations like Apple Shortcuts under `upstream/`.

Local packages in `packages/` include `luotopia_toolkit_core`, `luotopia_agent_harness`, `luotopia_agent_tool_runtime`, `luotopia_course_api`, `luotopia_flutter_bridge` and `luotopia_toolkit_virtual_cli`. The agent core stays independent of Flutter.

## Migration
Independent features include forum, course_review, course_space, social, account_center, dining, app_update, hot_update and weather. Dining has a thin campus wrapper and weather shares its card. AI remains in `features/pages/ai`. Follow the [campus directory](/en/docs/client/campus-sub-apps/) and forward exports to preserve imports during migration.

- [x] Unified API origin, separate auth and business Dio clients, isolated auth models, independent forum and reviews, website updates outside business Dio.
- [ ] Trim OpenAPI by tag and finish profile and cover integration.

## Template
```text
features/foo/
  data/foo_repository.dart
  domain/models.dart
  domain/foo_state.dart          # optional
  presentation/providers/...
  presentation/pages/...
  presentation/widgets/...
```
