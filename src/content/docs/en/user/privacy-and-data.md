---
title: "Privacy and data"
description: "Local storage, uploads, updates and telemetry"
sidebar:
  order: 10
  label: "Privacy and data"
---

This practical overview supplements the legal documents under **About → Legal** in the app.

## On your device
| Data | Handling |
|---|---|
| Timetables, grades and events | Local by default. Export or import again when changing devices. |
| WHU login | Academic cookies and passwords never go to Luotopia. |
| AI keys and conversations | Stored locally. Requests go directly to the provider you select. |
| Web access | On by default. Untrusted page content stays in the local workspace outside the chat. |
| VPN password | Secure storage only when remembered. Sent only to the VPN server. |
| Payment details | Temporary until passed to checkout, then cleared. |
| Parser cache | Signed scripts from the official site, verified locally. |

## Luotopia servers
Login, profile, sessions, forum posts, reviews and optional push registration tokens go to Luotopia. When you request eligibility sync, the server uses course identifiers and a one-time WHU token to verify grades. It keeps enrollment records private and includes matching numeric grades in anonymous aggregates.

## Third parties and website
**AI tools** send relevant campus data, including test results, diagnoses, receipts, order numbers and amounts, to your configured model endpoint and log it locally. This is enabled by default with no separate switch.

Weather goes to your provider. aTrust handles VPN login and tunnel traffic. School or external checkout services process payments directly. Luotopia never handles the funds. Changing the custom backend leaves the website unchanged for releases, scripts, legal pages and links.

## Telemetry
Analytics, crash reports and performance monitoring are **off by default**. Enable them under Privacy if desired.

[Accounts](/en/docs/user/accounts/) · [Settings](/en/docs/user/settings/) · [FAQ](/en/docs/user/faq/)
