---
title: "Client development"
description: "Flutter client reference"
sidebar:
  order: 0
  label: "Overview"
---

The Flutter client in `app/` uses Riverpod, Material 3 and go_router. Use M3E loading and root `showAppSnackBar*`. Business calls use Bearer without global HMAC. Keep WHU sessions local in `whu_auth`. Weather goes directly to providers and updates come from `www.whu.sb`. Public docs cover contracts and engineering boundaries.

[User guide](/en/docs/user/)

| Topic | Guide |
|---|---|
| Run Flutter and connect to the backend | [Development setup](/en/docs/client/setup/) |
| Feature-first MVVM and Riverpod | [Architecture](/en/docs/client/architecture/) |
| Directories, responsibilities and dependencies | [Project structure](/en/docs/client/project-structure/) |
| Layers, dependencies and migration status | [Flutter feature conventions](/en/docs/client/feature-architecture/) |
| Providers, ViewModels and Notifiers | [Riverpod state management](/en/docs/client/state-management/) |
| Material 3, themes and feedback | [UI and components](/en/docs/client/components/) |
| Native targets, HarmonyOS and wide layouts | [Platform support](/en/docs/client/multi-platform/) |
| Luotopia JWTs, WHU sessions and server overrides | [Authentication and accounts](/en/docs/client/auth/) |
| Dio, Bearer JWT and customServerUrl | [API integration](/en/docs/client/api-integration/) |
| Campus apps, authentication and WebView | [Campus development](/en/docs/client/campus/) |
| Connect campus services to CAS and academic authorization | [WHU academic sessions](/en/docs/client/campus-whu-auth/) |
| Service folders, shared code and migration paths | [Campus app directory](/en/docs/client/campus-sub-apps/) |
| Integrate AppWebViewPage | [WebView guidelines](/en/docs/client/webview/) |
| Available services and work in progress | [Feature map](/en/docs/client/features/) |
| Package releases and signed JavaScript parsers | [App and parser updates](/en/docs/client/updates/) |
| Flutter tests and coverage areas | [Testing](/en/docs/client/testing/) |
| Retired client protocols, paths and behavior | [Migration notes](/en/docs/client/removed-and-migrated/) |
| Feature switches, parameters and targeting | [Remote configuration](/en/docs/client/cloud-control/) |
| Render JSON specifications, bind data and produce layouts in JavaScript | [Declarative UI (SDUI)](/en/docs/client/sdui/) |
