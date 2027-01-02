---
title: AI Assistant
description: A conversational agent that works inside your account. What it can do, how it asks for approval before a change, and how its usage budget works.
sidebar:
  order: 2
---

The **AI Assistant** is a chat that can *do things*, not only answer
questions. It works inside your account with shell and file access and the
panel's own operations, so "my WordPress site shows a database error" can
end with the cause found and, once you approve the fix, corrected.

It knows your account's layout (which sites and services you have) and
answers in your panel language. **Assistant** in the panel's top bar opens
it as a side panel that stays open as you move between pages: you can read
a log or change a setting while it works, and a page it points you to
opens beside the conversation.

:::note[Not on every server]
Your provider can leave it out of a small server; then the panel doesn't
show **Assistant**. On some small servers it stops when idle: the first
answer takes a few seconds, and the chat shows "Starting the assistant…"
until it's ready.
:::

The assistant can:

- **Inspect and edit your files, and run commands**, as your own system
  user, with exactly your permissions, inside your home directory.
- **Use panel features for you**: create and configure databases and app
  servers, inspect services. It uses the same operations and validation as
  the panel interface, and is a client of the same interface your own AI
  tools reach through the [MCP server](mcp-server.md).

## How it asks for approval

The dividing line is between a read and a write.

| | Examples | What happens |
| --- | --- | --- |
| **Read** | Reading files, listing processes, inspecting configuration. | Done freely. This is what makes diagnosis fast. |
| **Panel change** | Creating or changing a panel resource (a DNS record, an email address, a database, an app server). | The conversation stops at a proposal card filled with the assistant's values, which you can edit before pressing **Apply change** or **Decline**. |
| **File or command write** | Editing a file, or running a command that isn't read-only. | The conversation stops at a confirmation card showing the action, with **Approve**, **Refuse…**, and **Stop**. |

Nothing in your account changes until you apply or approve the action —
unless you opt in to skip asking for the rest of that conversation:

- On a proposal card, ticking **Apply future changes in this chat without
  asking** before pressing **Apply change** tells the assistant to apply
  further proposed changes in that conversation automatically, as it filled
  them (each card still appears in the chat, and a change the panel refuses
  stays on its card for you).
- On a confirmation card, ticking **Auto-approve future confirmations in
  this chat** before pressing **Approve** approves further file edits and
  commands in that conversation without showing the card.

Both checkboxes apply to **that conversation only** (for the current browser
session). The assistant still asks in any other conversation, it always asks
before it restores [from a backup](../files/backups.md), and it never
auto-answers a question it asks you.

Two more properties complete the safety model:

- **Confinement.** The assistant authenticates on the server as you. It
  can't see or touch anything your own user can't, and it can't open an
  outbound SSH connection.
- **A record.** Each command and tool call stays in the conversation, which
  is kept for two months after its last message.

:::caution[Check what you approve]
The assistant acts as you. A destructive command you approve is still
destructive.
:::

## Building a site

The assistant fixes and configures; building a site is
[AI Site Builder](site-builder/index.md)'s work. Ask it for a new site or
a redesign, or let a conversation turn into writing one, and it answers
with a card: **Open in AI Site Builder** opens a new site with your request
as its description. Where your account has no AI Site Builder, the card says
so.

Your provider may let the assistant build sites itself. It then does so
as any other task, with the same approval checks, on the assistant's
budget. Either way, it refuses a page that imitates another
organization's sign-in or payment page.

## Usage and budget

The assistant draws on a budget your provider grants, which refills on a
schedule.

- **With no budget,** the assistant is off entirely.
- **When the budget runs out,** it pauses until the refill.

You get a clear message in both cases and can still read past
conversations. AI Site Builder has [credits of its own](site-builder/credits.md):
neither spends the other's. See
[Quotas and limits](../getting-started/quotas-and-limits.md). What the
assistant used each month is on [AI Usage](../insights/ai-usage.md).

Conversations are kept per account. When you're done with one,
**archive** it: it leaves your active list but stays on record.

:::tip[Prefer your own model?]
The same capabilities are available through the
[MCP server](mcp-server.md), with your own AI tool and your own budget.
:::
