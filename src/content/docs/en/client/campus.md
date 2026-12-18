---
title: "Campus development"
description: "Campus apps, authentication and WebView"
sidebar:
  order: 10
  label: "Campus development"
---

The entry lives in `features/pages/campus/`. Each directory in `lib/features/pages/campus/sub_apps/<name>/` represents a real service. Keep helpers with their service. See [directory](/en/docs/client/campus-sub-apps/), [WHU sessions](/en/docs/client/campus-whu-auth/) and [WebView](/en/docs/client/webview/).

## Implementation
Classify reads and remote changes. Use `whu_auth` to check and renew login, convert responses in data and handle loading, empty, failed and signed-out states. Ship the route with its grid entry.

| Feature | Boundary |
|---|---|
| Personal timetable | Direct academic access, no cookies sent to the server |
| Rooms and reference data | UI and optional `campus/*` API |
| Cards, seats and sports | Local session and WebView, no server password storage |
| Course reviews | Minimal eligibility sync with identity and course_review |
| Bus preview | `CampusBusCard` and local layout preferences |
| Packages and scripts | Website, independent of `system` |

## Bus
In `campus_page.dart`, set `showBusPreview = layout.showBusPreviewCard`. When true, add `bus` to `excludedAppIds`. Otherwise show its grid icon unless in `hiddenAppIds`. Never gate the preview on login. Place the toggle below weather and bus cards and above the editing toolbar.
