---
title: "Accounts"
description: "WHU and Luotopia sign-ins"
sidebar:
  order: 3
  label: "Accounts"
---

## WHU account

Open **Settings → WHU account**, sign in and follow the linking instructions. You can then check your school, major and class, relink or sign out. Most campus services require this account, including timetable import, grades, academic progress, seats, sports, E-card, mail, messages and hospital services. E-card and Smart Luojia use the local session to open campus pages. Academic credentials and cookies stay on your device and are never sent to Luotopia servers.

## Luotopia account

1. Open **Settings → Luotopia account** for the forum, reviews and cloud services. Login requests go to Luotopia.
2. Enter a username or email and password. To register, use at least three characters for your username and six for your password. Email is optional. Allowed domains depend on server settings, often `@whu.edu.cn`.
3. Complete any CAPTCHA, second factor or passkey prompt. Manage your profile, security, API credentials and sessions here, including signing other devices out.

### Open data credentials

Any Luotopia account can request read access. Link your WHU identity before editing meal suggestions. In the app, open **Settings → Luotopia account → [API credentials](https://luotopia.whu.sb/settings/luotopia-auth/api-credentials)**. Select a dataset and permissions, create the credentials and save the key and one-time secret. Only the app manages credentials. Rotation and revocation take effect immediately.

Send `X-Api-Key` and `X-Api-Secret` with `GET https://data.whu.sb/v1/me` to check permissions, linked identity, quotas and usage. See [Open data](/en/open-data/) for examples.

### Other accounts

**Settings → Other accounts** shows credential health. Each service stores its credentials separately. Seven adapters under `features/account_center/` cover WHU CAS, Luotopia, Coremail, aTrust VPN, Zhiyin and Mango bikes, and Ham social login. Xiji labs, CS Yiban awards, Lepao running, Chaoxing courses and check-ins, and vehicle registration use separate stores on the same page.

## Course reviews
To post a [review](/en/docs/user/campus/), sign in to Luotopia and [verify enrollment](/en/docs/user/scores/) with a single-use WHU sign-in token. Your academic cookies stay local.
