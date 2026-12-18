---
title: "Remote configuration"
description: "Feature switches, parameters and targeting"
sidebar:
  order: 18
  label: "Remote configuration"
---

## Priority
`core/cloud_control/` fetches settings without a release. Rules for `user_id` override `role`, then flag defaults. An unqualified role such as `admin` belongs to `permission`. Qualified names like `beta:cohort_a` specify a group. Use local `_defaults.dart` when the server is unavailable.

## Modules
Under `lib/core/cloud_control/`, see README and `cloud_control_{api,controller,cache,keys,models,defaults,platform,providers}.dart`. Manage rules in `features/admin/presentation/cloud_control/`. `lib/core/config/sub_app_config.dart` exposes keys via `subAppConfigProvider`.

| Key | Purpose |
|---|---|
| `subapp.*` | Campus entries such as bus, dining, ebike and courseSharing |
| `courseSharing.*` | Feature settings and parameters |
| `developer.channel` | Stable developer tools, off by default. Grant by user or role without making testers admins. |

Check `subAppEnabledProvider(<id>)` with `SubAppIds.*` and respect [ohos safety flags](/en/docs/client/multi-platform/).
