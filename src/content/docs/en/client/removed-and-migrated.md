---
title: "Migration notes"
description: "Retired client protocols, paths and behavior"
sidebar:
  order: 17
  label: "Migration notes"
---

## HMAC
Replace `X-Api-Sign`, `X-Api-Ts` and any embedded global `api_secret` with HTTPS and `Authorization: Bearer <token>`. User-scoped `X-Api-Key` and `X-Api-Secret` are restricted integration credentials. Business requests no longer sign the body globally.

## Campus
Follow the [path migration table](/en/docs/client/campus-sub-apps/). Course import belongs under `features/pages/campus/sub_apps/timetable/course_import/`. Never recreate a top-level `sub_apps/course_import/`. Update imports even if exports still forward them.

## Release checks
Stable and release builds also honor `receivePrereleaseUpdates`, enabled by default. See [updates](/en/docs/client/updates/). Never rely on private APIs, debug flags or internal bridge names, or send WHU cookies to Luotopia.
