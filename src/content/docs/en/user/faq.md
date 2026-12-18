---
title: "Frequently asked questions"
description: "Imports, payments, reminders and updates"
sidebar:
  order: 11
  label: "FAQ"
---

## Imports fail or Home is empty
Check your WHU login, access to academic services and any required CAPTCHA. During maintenance, retry later. Otherwise sign out and back in. Import a [timetable](/en/docs/user/timetable/) or add an [event](/en/docs/user/schedule/). Check the visible range, transparency and wallpaper in Home and Appearance.

## Missing reminders
Allow notifications, check reminder settings and disable restrictive battery saving. Android also needs the correct channel and exact alarms for precise timing.

## Payments and hospital records
Reopen E-card payment codes instead of using screenshots. Check the device clock, WHU login and any available web alternative. For missing hospital bookings, payment records or unpaid bills, refresh scripts in **Settings → Hot updates** and confirm WHU login.

> [!WARNING]
> After AI checkout, allow a minute for verification. If order `{orderNo}` is pending, check the order and balance in Utilities or Campus network payments. **Do not pay twice.** Closing checkout without paying ends the prompt. Create another order only after confirming nonpayment.

## AI errors
Check the API address, key, model and network independently of Luotopia login. Allow microphone access. Download Whisper in **AI → Read aloud** or set a real-time key for OpenAI or DashScope. A compatible provider key may be reused.

## Moving devices and passwords
Export courses as Luotopia JSON and import the file on the new device. Reimport grades. Events have no reliable cloud backup. Sign in to the same Luotopia account for the forum. WHU sessions stay local. Luotopia passwords go only to its sign-in endpoint. AI keys go only to the configured provider.

## Missing campus features
Sign in to Luotopia and enable Forum in General → Navigation. Reviews also require course verification. Check any custom server. Library loans show due dates, while study bookings manage seats. The [bus preview](/en/docs/user/campus/) replaces the grid icon. Hold a campus icon to change the preview setting or unhide the bus.

## Updates and installation
Check access to `www.whu.sb` and use **Settings → About → Check for updates**. The website supplies packages. Betas are included by default. With betas disabled and no stable version, checks may fail. See [downloads](/en/download/) for unsigned builds and Mac requirements or [TestFlight](/en/docs/user/testflight/) for iPhone and iPad.

Pull down in Hot updates to fetch missing scripts. These update parsers independently of the APK. Built-in scripts remain available on failure, though new features may be limited.

## VPN
App-only proxying needs no extra permission. Experimental system proxying needs Android or iOS VPN approval, a Windows wintun.dll and administrator rights, or macOS system HTTP proxy permission. If SMS or TOTP verification expires, reconnect and request a new code.
