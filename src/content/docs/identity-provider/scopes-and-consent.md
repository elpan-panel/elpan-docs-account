---
title: Scopes and consent
description: What an application can learn about a user. The scope policy per application, the consent screen, and how to revoke access.
sidebar:
  order: 3
---

A scope is a unit of what an application can learn about a user:

| Scope | Gives |
| --- | --- |
| `openid` | The ability to sign in at all, with the user's stable identifier. |
| `profile` | Display name and basic profile. |
| `email` | The user's email address. |
| `address`, `phone` | Postal address and phone number. |
| `offline_access` | The ability to stay signed in; this is what gives refresh tokens. |
| `elpan:identities` | The addresses the user can send as. |
| `elpan:groups` | The addresses of the [groups](../domain-users/groups.md) the user belongs to. |

The three mailbox levels, `mailbox:mcp:read`, `mailbox:mcp:organize`, and
`mailbox:mcp:send`, are granted only to an AI app connecting to a mailbox on
your mail server: see
[Connect a mailbox to an AI app](../ai/connect-a-mailbox.md).

## Scope policies

Scopes aren't a plain on/off list. Each application has a **scope policy**
per scope:

| Policy | Meaning |
| --- | --- |
| **Mandatory** | Always granted. The application can depend on it. |
| **Default** | Pre-selected on the consent screen. The user can remove it. |
| **Optional** | Offered on the consent screen. The user can add it. |
| **Prohibited** | Never granted, whatever the application asks for. |

A new application starts with `openid`, `profile`, and `email` mandatory,
`offline_access` optional, and everything else prohibited.

:::caution[Treat `offline_access` with care]
A refresh token is access that outlives the browser session. Grant more
than the default only to an application that needs it.
:::

:::tip["The requested scope is not allowed"]
The application asked for something you prohibited. Check this policy.
:::

## Consent

The first time an application asks for access, the user sees a consent
screen. It names the application with the name, publisher, and logo you
registered, lists the permissions, and offers allow and cancel.

- **Allow** sends the user back to the application, signed in.
- **Cancel** also sends the user back, with the `access_denied` error, so
  the application can show its own sign-in page again. No consent is
  recorded.
- **Sign in as another user**, next to the user's address, signs them out
  of the sign-in portal in this browser and opens the sign-in page for the
  same application. The next user is asked for consent, and the application
  gets that user. The first user's sessions at applications go on.

The decision is remembered, so the second sign-in asks nothing. An
application that sends `prompt=consent` gets the consent screen every time;
so does one that sends `prompt=select_account`, so the user can switch
accounts.

:::tip[The request survives the sign-in]
The provider keeps the application's request for 30 minutes. A user can
sign out, sign in as someone else, complete a second factor, or set one
up, and still land on that application's consent screen, not the portal.
:::

You can revoke the decision in three places:

| Revoked by | Where |
| --- | --- |
| **The user** | **Connected Apps** in their [portal](../domain-users/the-sign-in-portal.md). |
| **You** | [The user's panel page](../domain-users/managing-domain-users.md). |
| **For one session** | The provider's **Sessions** tab. It shows the live sign-ins per application, each of which you can revoke. |

## Taking a user's access away

Access is taken away in one place, the panel, with no per-application
cleanup. It ends at the provider at once, and in each application when the
application is told or next asks.

| What you do | What ends at the provider |
| --- | --- |
| **Sign Out** on one of the user's sessions | That session and its refresh tokens. |
| **Sign Out All** on the user's sessions | Every session and refresh token, and the user's sign-in at the portal in every browser. |
| **Reset Credentials**, or **Lock Down Domain User** with its default measures | Every session and refresh token, and the user's sign-in at the portal. With the lockdown's defaults, which also remove passkeys and app passwords, they can't sign in again until they complete the new setup link. |
| **Delete** the user | Every session and refresh token, and every sign-in from then on. |

An application learns of it in one of two ways:

- **It's told.** When a session ends any of these ways, the provider
  sends a back-channel logout to each application that registered one.
  The webmail and your
  [protected websites](../web-hosting/restricting-access.md) always do, and
  end the user's session a moment later.
- **It asks.** Any other application keeps its own session until it next
  asks the provider, when a token refresh or a new sign-in fails. An access
  token it already holds works until it expires, within the hour.
