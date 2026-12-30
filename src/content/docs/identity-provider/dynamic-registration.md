---
title: Client ID Metadata Documents and dynamic registration
description: "Client ID Metadata Documents (CIMD) and standard dynamic client registration (RFC 7591): how tools connect without pre-registration, and the guardrails on each."
sidebar:
  order: 5
  label: Dynamic registration
---

You [register](registering-applications.md) most applications yourself.
The provider also supports two zero-setup ways for a client to identify itself
with nothing created first:

- **Client ID Metadata Documents (CIMD)** (`draft-ietf-oauth-client-id-metadata-document`):
  the client's `client_id` is an HTTPS URL whose JSON document declares its
  name and allowed redirect URIs. This is what current MCP clients use when
  connecting to an MCP server *you host behind this provider*.
- **Dynamic client registration (DCR)** (RFC 7591): the client calls the
  provider's registration endpoint to create a client record first, as
  Thunderbird and other OIDC tools do.

:::note[Not the same as connecting to the panel's MCP server]
There you authenticate as the account holder through the panel's built-in
mechanism, and no identity provider is involved. See
[MCP server](../ai/mcp-server.md).
:::

## Client ID Metadata Documents (CIMD)

When a client presents an HTTPS URL as its `client_id`, the provider fetches
the metadata document at that URL (refusing private network addresses and
non-HTTPS redirects), checks that `client_id` in the document matches the URL
and that the requested `redirect_uri` is listed, and requires PKCE (`S256`).

On the consent screen, the provider shows **the host that served the metadata
document** as the client's identity rather than trusting the client's display
name alone, and warns when a loopback redirect hands the code to a local
program. Nothing is written to your provider's database until a user actually
approves consent, and CIMD clients are **outside the 100-client dynamic
registration cap**: one client URL (such as Claude or ChatGPT) is shared
across all domain users who consent to it, and is cleaned up automatically
once it has no active sessions.

## Dynamic registration guardrails

Dynamic registration is always on for domain identity providers; there's no
switch. Three limits control it instead:

- registration is rate-limited
- each provider holds at most **100** dynamically registered (RFC 7591) clients
  (CIMD clients do not count toward this cap)
- a client **nobody uses is deleted**: one week without an active sign-in,
  and it's removed. Leftover tests don't pile up.

:::note[Registration gives existence, not access]
This is what makes it safe. Users of a self-registered client go through
the same sign-in, the same
[consent screen, and the same scope policies](scopes-and-consent.md) as
an application you registered by hand. And only your own users can
consent at all.
:::

Your **Applications** tab lists the applications you registered.
**Show all applications** lists the others too, the self-registered ones
and those known by their metadata document, such as the AI apps your users
connected, with how each one registered. A self-registered client manages
itself with the registration token it receives at creation, so it has no
**Delete** there.

:::tip[Register long-lived software by hand]
When you [register it yourself](registering-applications.md), you control
its name and logo on the consent screen, and it survives periods without
use.
:::
