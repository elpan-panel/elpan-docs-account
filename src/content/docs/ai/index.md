---
title: AI features
description: The AI features of your account. The built-in AI Assistant works inside your account, the MCP server lets your own AI tools operate it, AI Site Builder builds a website from a description, and your domain users connect their mailboxes to their AI apps.
sidebar:
  order: 0
---


The panel is built to be operated by an AI as well as by a person. The AI isn't
a help chatbot beside the panel: every panel feature is an *operation*
(create a database, read a file, replace a DNS record, restart a
container), and an AI calls those operations directly, with the same
validation and permissions as the buttons in the interface.

There are two ways to have an AI operate your account. The one real
difference is whose AI does the work.

| | [AI Assistant](ai-assistant.md) | [MCP server](mcp-server.md) |
| --- | --- | --- |
| **Where it runs** | A chat inside the panel. | Your own AI tools: Claude, an IDE assistant, or any Model Context Protocol client. |
| **Who supplies the model** | Your provider, from a budget they grant you. | You. |
| **What limits it** | You approve writes (or opt in per conversation). | The scopes you approve at consent, and your client's confirmation policy. |

Both reach the same operations, and in both cases the AI stays inside your
account: it authenticates as you and can do nothing your own user can't.

## What it's useful for

An AI that can *act*, not only answer, closes the distance between
diagnosis and repair:

- **Debugging what's broken.** "My site returns a 500": a model can read
  your error logs, open the file the trace points at, and check which PHP
  version the site actually runs, reaching the cause in one pass. See
  [Logs](../insights/logs.md).
- **Work that spans several screens.** Putting an application online
  touches a database, an app server, a mount, and DNS. Describe it once in
  a sentence; the AI does it as a sequence and shows you each write first.
- **Bulk and repetitive changes.** Address changes across a domain, a
  batch of DNS records, file cleanup after a migration: slow in a form,
  short to describe.
- **Questions about your own setup.** Not "how does DNS work" but "which
  of my domains has no SPF record". Only something with access to your
  account can answer that.

## Why it stays safe

Both ways rest on the same foundation:

- **The AI acts as you, never above you.** It authenticates on the server
  as your account and runs commands as your own system user. There's no
  elevated path: what your user can't do, the AI can't.
- **A write needs approval.** The assistant stops at each change — with
  **Apply change** / **Decline** for panel changes and **Approve** /
  **Refuse…** for file edits and commands — unless you tick the card's box
  to skip asking for the rest of that conversation. MCP access is limited
  by the scopes you approve, and your client applies its own confirmation
  policy.
- **A read is free.** Listing files, reading logs, and inspecting
  configuration only look, so they need no approval. This is what makes
  diagnosis fast.
- **The assistant's work stays readable.** Each command it ran and each
  operation it called is in the conversation, which is kept for two months
  after its last message. The panel has no such list for a connected MCP
  client: look in the client's own history.

:::caution[Check what you approve]
"The AI acts as you" cuts both ways. A destructive command you approve is
still destructive.
:::

## AI Site Builder

Building a site from a description is the work of
[AI Site Builder](site-builder/index.md), a product of its own beside the
AI Assistant: a preview, versions, a Publish button, and credits of its
own.

## Your domain users' mailboxes

Your domain users can connect their own mailbox to Claude, ChatGPT, or
another AI app, at your mail server's address. That's theirs, not yours:
the app reads one mailbox, with the level its user chose, and nothing of
your account. See [Connect a mailbox to an AI app](connect-a-mailbox.md).

## In this section

- [AI Assistant](ai-assistant.md): the built-in chat, what it can do, the
  approval model, and the usage budget.
- [MCP server](mcp-server.md): connecting your own AI tools, the OAuth
  consent, the scopes, and what the tools cover.
- [Connect a mailbox to an AI app](connect-a-mailbox.md): what your domain
  users connect, the three levels, and your two switches.
- [AI Site Builder](site-builder/index.md): a website from a description,
  the workspace, publishing, and credits.

:::tip[Writing a script instead?]
If your code decides what to call and no AI is involved, the same
operations are available as a conventional
[REST API](../integrations/api.md) with API keys.
:::
