---
title: MCP server
description: Connect Claude, an IDE assistant, or any MCP client to your account over OAuth, with no key to paste, and let it use the same operations as the panel.
sidebar:
  order: 3
---

The panel includes an **MCP server**: a standard endpoint through which an
AI tool you already use operates your hosting account. AI clients use the
Model Context Protocol to find and call external capabilities; once
connected, a model can work with your account instead of only being told
about it.

The idea is the same as the built-in [AI Assistant](ai-assistant.md), with
the parts in different places:

| | AI Assistant | MCP server |
| --- | --- | --- |
| The model | Supplied by your provider. | Your own. |
| The client | The panel. | Your own AI tool. |
| The operations | The same, with the same validation. | The same, with the same validation. |

The server is at `https://<your panel>/mcp`. The panel's Integrations page
shows it under **Integrations → Model Context Protocol (MCP) Server**.

## Connect a client

On the panel page, pick your client and use what it gives: a button that
adds the server to the client, a command, or a configuration to paste.
There's no token to create; nothing it shows is a secret. For Claude Code,
for example:

```bash
claude mcp add -t http -s user tambora-supply https://control.srv1.kerinci-data.test/mcp
```

The first connection opens a browser **consent screen**: sign in as the
account holder and approve the scopes the client asks for. The client then
holds its own short-lived credentials, rotated automatically.

A client that can't connect this way can still use an OAuth client you
register yourself under **Integrations → OAuth → Clients**: give it the
client ID.

## The server name

Every client asks for a name for the server, and the AI sees it in every
tool it calls. The panel suggests one made from your account's domains,
so the AI knows which account the tools act on, which matters when one
client is connected to several accounts. Each client has its own rules for
the name, so the suggestion changes with the client you pick; if you type
your own, or write the configuration by hand, keep to the form the panel
shows for that client. A name the client doesn't accept may only fail at
the first prompt, as an error from the AI provider.

:::note[This OAuth is not your identity provider]
It belongs to the panel and authenticates **you, the account holder**. It
has no connection to the
[identity provider](../identity-provider/index.md) you can run for your
domain users, and an MCP client works on an account without one.
:::

:::note[Not for reading mail]
No tool here reads a message. A domain user who wants an AI app in their
mailbox connects to the mail server instead: see
[Connect a mailbox to an AI app](connect-a-mailbox.md).
:::

:::note[Revoking access]
Access uses OAuth, not a key, so you revoke it by disconnecting the app
under **Integrations → OAuth → Connected apps**, not on the API Keys page.
The two credential systems are separate by design.
:::

## What a connected client can do

Each tool is named `resource_verb`: `database_list`, `appserver_create`,
`dns_rrset_replace`, `file_write`. Together they cover what the panel
itself manages:

| Area | Covers |
| --- | --- |
| **Applications and services** | Databases and database servers, app servers, containers and pods, websites and the mounts that route to them, services on your domains, and TLS certificates. |
| **Files** | Read, write, list, copy, move, archive, extract, and the trash. This is what lets a client edit your site's code the way it edits a local project. |
| **Backups** | Back up now, look into a snapshot, and [restore parts of it](../files/backups.md#from-the-api-an-ai-tool-or-the-assistant) after a preview. |
| **Email** | Addresses (domain users, send-only addresses, forwarders, groups, mailing lists, rejectors, and relayers), app passwords, and the traffic, access, and failure logs. |
| **DNS** | List, view, replace, and delete record sets; export a zone. Ask for a new domain, check and cancel the request ([Add a domain](../domains-and-services/add-a-domain.md)). No tool removes a domain: that's for you, on its **Remove** page, or for your provider when your domain limit is 0. |
| **The account itself** | Shares, processes and signals, resource usage, [AI usage](../insights/ai-usage.md), identity-provider clients, and the global search behind the panel's <kbd>Ctrl</kbd>+<kbd>K</kbd> box. |

Read-only tools are marked as such in the protocol, so a well-behaved
client can tell "look at this" from "change this" and ask you at the right
moment.

Most tools take a human-readable name as well as an id: wherever a UUID
works, so does `alice@example.com` or `example.com`, so a model needn't
look up an identifier first.

:::tip[The authoritative list]
The live **API reference** on the panel page comes from the server itself.
The groups above are a summary.
:::

## Built-in skills

In addition to tools, the MCP server publishes the panel's built-in hosting guides
as **MCP Skills**. They cover the same platform-specific details the built-in AI
Assistant uses—setting up websites and PHP, running app servers and
containers, managing databases, DNS, email, web permissions, logs, and the
web application firewall. A client that supports skills pulls in the
matching guide when you ask it to work on a feature; others can read the
same guides as MCP resources.

Any connection can read them, whatever scopes you approved: they are
guides, not account data. Only the guides for features installed on your
server are published.

## Limiting what it can do

Two things limit a connected client: the **scopes** you approved at
consent, and the confirmation policy the client applies before it writes.

A scope has the form `resource:access`, e.g. `database:readonly`,
`file:readwrite`, `dns:readwrite`, plus two umbrella scopes,
`all:readonly` and `all:readwrite`. Write access includes read access. The
umbrella scopes leave out your files (`file:…`) and restoring from backups
(`snapshot:…`), which you approve by name.

:::caution[Approve the smallest set that works]
A client that only answers questions about your setup doesn't need write
scopes. With `all:readwrite` it can change or delete nearly everything you can.
:::

Beyond scopes, the confinement is the same as everywhere in the panel: the
server acts as your account and can't reach another account. The panel has
no list of the calls it made; your AI tool's own history has them.

## MCP or the API?

| Use | When |
| --- | --- |
| **MCP server** | An AI decides what to call. Authentication is OAuth, and the server describes each tool to the model so it can choose. |
| **[REST API](../integrations/api.md)** | Your code decides what to call. Authentication is an [API key](../integrations/api.md#api-keys) you create and revoke yourself. What a cron job or deploy script needs. |

The operations underneath are the same; only the authentication and the
shape differ.
