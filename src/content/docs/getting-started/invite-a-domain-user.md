---
title: Invite a domain user
description: Create a mailbox and give its owner a setup link. They set their own password; you never know it.
sidebar:
  order: 3
---

Creating a mailbox creates a person's identity on your domain. You never
set, see, or send their password: the new user chooses their own
credentials through a **setup link**.

## 1. Create the domain user

Open **Email & Identity → Addresses**, choose the domain, select
**Create**, and choose **Domain User**. When you save, the panel shows a
welcome card once, with:

- the **setup link** for the new user
- a **PIN** and a claim address, for when the full link is inconvenient to
  send. The user enters the PIN together with their email address.

:::danger[Copy the card before you leave the page]
The panel doesn't store the card and can't show it again. If you lose it,
or the link expires after 7 days, reset the user's credentials on their
page for a new link.
:::

## 2. Pass it on

Send the link over a channel you trust: chat, an email address the person
already has, or in person. The same goes for the claim address, email
address, and PIN.

:::caution[Keep the link secret, like a password]
The link works once. The first person to open and complete it owns the
domain user's sign-in.
:::

## 3. What the user does

The link takes the user to the
[sign-in portal](../domain-users/the-sign-in-portal.md) on your domain,
where they:

1. choose a password, or a **passkey** and no password;
2. set up an authenticator app, if your settings require a second step;
3. at their first sign-in, fill in their name, language, and time zone.

From then on they manage everything in the portal: password changes,
passkeys, the second step, app passwords for mail clients, active
sessions, and connected apps. Its **Set Up a Mail App** page shows how to
connect their apps; see
[Mail clients & webmail](../domain-users/mail-clients-and-webmail.md).

:::tip[Send the user their docs with the link]
[Use your setup link](docset:user/getting-started/use-your-setup-link/)
in the domain user docs takes them through the setup, and the rest of
[those docs](docset:user/) through everything after it.
:::

## Where you come back in

You never handle a user's credentials, but **Addresses** keeps you in
control:

- apply an authentication policy
- review sessions and access logs
- reset credentials, which issues a new setup link
- lock down the domain user if somebody else gets into it
- choose what a user who can't sign in is told to do, e.g. your phone
  number: [Choose what the page
  shows](../domain-users/when-a-user-cannot-sign-in.md#choose-what-the-page-shows)

See [Manage domain users](../domain-users/managing-domain-users.md) and
[Your domain users](../domain-users/index.md) for the full picture.
