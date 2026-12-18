---
title: "WHU academic sessions"
description: "Connect campus services to CAS and academic authorization"
sidebar:
  order: 11
  label: "WHU sessions"
---

## Authentication gateway
Campus pages in `lib/features/pages/campus/` use `lib/features/whu_auth/`. Reuse its WebView, cookies, redirects and refresh logic. Course import lives in `sub_apps/timetable/course_import/`.

1. The user signs in through the embedded WHU account page. The app stores the CAS cookie and exchanges it for an academic session.
2. Check authentication before loading. Direct signed-out users to WHU account. Request an authorized session from the gateway for authenticated users.
3. Pass the session to a data service independent of page context. **Always close it after use.**

## Read-only services
Grades use the gateway, fetch results and map them to page models. Personal timetables become local courses for Home and lists without changing university records. Use this pattern for rooms, course catalogs and resource lists.

Keep navigation in Campus, interaction and loading states in pages and ViewModels, rules in domain, requests and parsing in data. Keep private models local and move reused ones to `shared`.

## Interactive services
For seat and sports bookings, card payments and future library renewals, show current server state and consequences. Confirm changes, disable duplicate submissions, separate reads from writes and fetch fresh state after submission. Never persist optimistic success before confirmation. Explain failures and allow retry or safe exit.

Distinguish initial loading, ready, submitting, refreshing after success, failed submission and expired authorization in the ViewModel.

## Integration checklist
Identify CAS or academic access requirements. Register the grid entry and route. Define a minimal domain model, reuse services or add one, and cover signed-out, loading, empty, failed and successful states. Check session closure and keep business rules separate from token handling.

## Errors
Prompt sign-in for missing credentials and reauthentication for expired CAS cookies or failed authorization. Report failed requests separately from login HTML, unexpected pages or changed fields. Never expose cookies or credentials in logs or UI.
