---
title: Domain users
description: A domain user is a self-managed identity on your domain, with its own sign-in and credentials, and single sign-on into the services and apps you offer.
sidebar:
  order: 0
---


A **domain user** is a person you give an identity on your domain. Their
email address identifies them and is also their sign-in.

:::note[You never handle a domain user's credentials]
A new user sets their own credentials through a single-use
[setup link](../getting-started/invite-a-domain-user.md). A reset works
the same way.
:::

## Create a domain user

Open **Email & Identity → Addresses**, select the domain, choose **Create**,
and select the **User** type. The same screen offers groups, forwarders,
and other address types, but only a user is a full sign-in identity.

A user needs two things:

- a **username**, the local part of their email address and their sign-in:
  `alice` on `example.com` gives `alice@example.com`
- a **name** to show for the user

Optionally, add the user to **[groups](groups.md)** or write an internal
**note** for yourself. The user sets up everything else: password, passkey,
two-factor authentication, and profile.

:::danger[The welcome card is shown once]
On save, the panel shows a single-use
[setup link](../getting-started/invite-a-domain-user.md), with a PIN as a
fallback. The new user sets up their sign-in with it and chooses their own
credentials.

Copy the card before you leave the page: the panel doesn't store it and
can't show it again.
:::

[Invite a domain user](../getting-started/invite-a-domain-user.md) has the
full procedure and how to hand the link to the user.

## What a domain user can reach

A domain user's sign-in is an OpenID Connect identity, not tied to one
service: it's single sign-on across everything you offer on the domain:

- **Webmail** in the browser.
- **Email, calendar, and contacts** in desktop and mobile apps, over
  standard protocols. Where the client supports it, the user signs in with
  OAuth.
- **File shares** and other services on your domain that ask for a
  password.
- **Your own applications.** Register them under the
  [identity provider](../identity-provider/index.md), and your domain users
  can sign in to them.

## Domain users in teams

A **[group](groups.md)** is a shared address, e.g. `support@example.com`,
whose members are domain users. It does three jobs at once:

- mail to the group reaches each member's mailbox
- a member can send *as* the group
- the group can decide who gets into a
  [restricted website](../web-hosting/restricting-access.md) or a section of
  your own application

Membership is set on the domain user, so one edit on a person's page
changes what they receive, what they can send as, and what they can open.

## What a domain user can do themselves

From their [sign-in portal](the-sign-in-portal.md), a domain user can,
without you:

- change their password, or drop passwords and use **passkeys**
- set up a second step: an **authenticator app** with backup codes, and
  phones or computers that approve their sign-ins
- create an **app password** for a client that can't sign in through a
  browser
- see and revoke their own **active sessions** and **connected apps**
- check their recent sign-ins, security changes, and mail
- edit their **profile**: picture, name, language, time zone, and contact
  details

Send them to [the domain user docs](docset:user/), written for them, for
the steps.

:::note
A security-sensitive step, such as adding a passkey, asks the user to
confirm their identity first, so an unattended signed-in screen can't be
used to take over the user's sign-in.
:::
