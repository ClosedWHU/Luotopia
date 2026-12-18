---
title: "AI"
description: "Configure a model and manage conversations"
sidebar:
  order: 8
  label: "AI"
---

## Setup
Open **Settings → AI settings**. You supply the model and credentials independently of your Luotopia login.

- Choose a preset or custom provider, API format, base URL and locally stored key. Enter a model or fetch the list. Expand model parameters to edit the optional system prompt.
- Manage assistants, skills and MCP services here. Web access is on by default. Turning it off removes search tools. Untrusted web pages stay in the workspace outside the conversation. Tinyfish is built in. Bocha, Brave and Tavily need your own keys.
- Test the connection and save.

## Chat
Send a message in AI. The header lets you create, switch, rename, pin and delete local chats. The menu offers context compression, image generation and read-aloud. Select a model, attach supported images or files, dictate or send. Expand advanced controls above the composer to change automation, assistant, skills or MCP for future requests.

Read-only tools usually run directly. Writes such as bookings need confirmation. Each financial action needs its own approval. Complete login or verification if asked. Result cards open the relevant service.

## Payments
Ask AI to check utility or campus network bills and create an order. Choose a channel on the confirmation card. Pay yourself at WHU Anxinfu for utilities or Alipay, WeChat Pay or UnionPay for network fees. AI cannot debit your account.

> [!IMPORTANT]
> Never approve payments in bulk. Leaving checkout unpaid dismisses the order prompt. Start again only if you know you did not pay. Verification can take a minute. If order `{orderNo}` is unverified, check the order and balance before retrying. See [FAQ](/en/docs/user/faq/).

## Voice and troubleshooting
Use **AI → menu → Read aloud**. Recognition supports system speech_to_text, stts, offline Whisper after model download, and real-time OpenAI or DashScope with a key (a compatible provider key can be reused). Playback uses online Edge or system stts voices. Allow microphone access for dictation.

Check the API URL, key, model and network. Your provider determines usage and charges. Show or hide AI under **Settings → General → Navigation**.
