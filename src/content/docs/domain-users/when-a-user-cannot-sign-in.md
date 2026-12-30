---
title: When a domain user cannot sign in
description: "The Can't sign in? page of the sign-in portal. What it shows your domain users, the request it sends you, and how you answer it."
sidebar:
  order: 5.5
---

The [sign-in portal](the-sign-in-portal.md) has no "Forgot password" link
that emails a reset link. A domain user's address is also their mailbox, so
a reset link there would hand the user's whole sign-in to anyone who can read the
mail, e.g. a mail client with an app password. Instead, you, the account
holder, set up the sign-in again.

The portal helps the user ask you. Under the sign-in form, **Can't sign
in?** opens a page with two parts:

1. What the user can do alone:
   - A user who forgot the password can sign in with a passkey and then
     change it.
   - A user who lost the authenticator app can enter a
     [backup code](the-sign-in-portal.md#backup-codes).
2. **Ask your administrator**, which you configure. See
   [Choose what the page shows](#choose-what-the-page-shows).

The two-factor prompt links to the same page: **Can't use your
authenticator app?** Send a user who is stuck to
[When you can't sign in](docset:user/sign-in-and-security/cant-sign-in/) in
the domain user docs.

## The request

With **Ask for help**, the user sends you a request: they type their
username and pick a reason from a fixed list. There is no free-text
message.

:::danger[Nobody verifies who asks]
Anyone who knows a username can send a request. It tells you what the
system saw, not who asked. Before you send a setup link, confirm the
request with the user through a channel you already trust, e.g. a phone
call, and never send the link to an address a stranger gives you.
:::

A request changes nothing on the domain user: it doesn't disable the
password or sign out a session, so a stranger can't use the page to lock a
user out.

The page gives the same answer for every username, including one that
doesn't exist, so it doesn't reveal which users exist.

### What you get

When a user asks, the panel:

- emails your [system mailbox](../email/system-mailbox.md)
- shows the request on every tab of the user's page
- adds it to **Sign-in Help Requests**, under **Email & Identity** in the
  menu
- adds a line to the user's auth log

The user is also told, by email to their mailbox and a notification to
their [devices](the-sign-in-portal.md#devices), so a user who didn't ask
can tell you.

The request shows:

| Fact | What it tells you |
| --- | --- |
| Reason | What the user selected: the password, the authenticator app, the passkey, or something else. |
| From | The browser, IP address, and country. |
| Device | Whether the browser is one of the user's registered devices. The strongest sign that the user really asked. |
| Correct password | The request came from the two-factor prompt, so the person entered the correct password. |
| How to reach them | The phone number or address the person typed, if any. Anybody can fill in the form, so it is no proof that the user asked: check it against what you know before you use it. |
| Requests | How many times the user asked. |

A user has at most one open request; asking again adds to it. The panel
sends at most one email per request per day.

## Answer a request

The user's page shows the request with these actions:

| Action | When to use it | Result |
| --- | --- | --- |
| **Reset credentials** | The user lost the password, or the passkey that was their only second step under **Allow password with 2FA**. | You get a [setup link](../getting-started/invite-a-domain-user.md) to give to the user, who can add a new passkey or an authenticator app with it. The old password stops working. |
| **Reset Authenticator App** | The user lost the authenticator app and the backup codes. | The user sets up a new app at the next sign-in. |
| **Mark as handled** | You helped the user some other way. | The request closes. Nothing else changes. |
| **Decline** | You don't help, e.g. the user didn't ask. | The request closes. Nothing else changes. |

A request also closes when the user signs in and when you
[lock down](managing-domain-users.md#lockdown) the user. An unanswered
request closes after 14 days, and a closed request is kept for 90 days.

:::note[The person who asked gets no answer]
The panel doesn't tell the person who asked that you declined, because it
can't know who that person is.
:::

## Choose what the page shows

You choose what **Ask your administrator** shows per
[identity provider](../identity-provider/index.md). The setting is at the
top of **Sign-in Help Requests**, and on the identity provider's
**Authentication** tab.

| Option | What the page shows |
| --- | --- |
| **Users can ask you for help** | The request form. The default. |
| **Show your contact details** | Text you write, e.g. your help desk's address. Markdown, like the portal's footer. |
| **Show nothing** | Only what the user can do alone. |

:::tip[Automate the answers]
The [API and the MCP server](../integrations/api.md) also list
and answer requests. An agent reads the open ones with
`sign-in-help-request_list`.
:::
