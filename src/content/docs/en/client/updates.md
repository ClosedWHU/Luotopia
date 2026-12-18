---
title: "App and parser updates"
description: "Package releases and signed JavaScript parsers"
sidebar:
  order: 15
  label: "App and parser updates"
---

| | Packages | Parsers |
|---|---|---|
| Module | `features/app_update` | `features/hot_update` |
| Source | `GET /api/releases/latest` | `/hot-update/manifest.json` |
| Validation | Public APK and desktop packages | Ed25519, checksum and sandbox tests |

Both use the website independently of the backend’s `system` domain on port 6262.

## Packages
Use **Settings → About → Check for updates** or a startup notification. Developer preference `receivePrereleaseUpdates` defaults to true and adds `?prerelease=1`. If disabled without a stable release, `not_found` appears as a failed check. See [migration](/en/docs/client/removed-and-migrated/).

## Scripts
`DefaultScripts` ships fallbacks. Download, verify the signature, sandbox-test and cache on disk. Without a default or cache, `getScript` returns an empty string without throwing. Settings shows the missing local copy and remote version. For new `ParserNames`, provide a default or ensure loading can finish without one. Keep private keys and complete parsers out of public docs.
