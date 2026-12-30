---
title: When you cannot sign in
description: "The panel's Can't sign in? page. What you can do on your own, how to ask your hosting provider for help, and what happens to the request."
sidebar:
  order: 4
---

The panel has no "forgot password" link that emails a reset. Your account
controls the websites and the mail of whole domains, and a reset by email
would make each of them only as safe as the mailbox that receives it.
Instead, your hosting provider sets up your sign-in again with a new
[setup link](../getting-started/your-setup-link.md).

**Can't sign in?**, under the sign-in form, opens a page with two parts:

1. **Try these first**: what you can do on your own.
2. **Ask your provider**: what your hosting provider offers.

## Try these first

| Problem | What to do |
| --- | --- |
| **I forgot my password** | If you have a passkey, sign in with it, then change your password on the [Password & Security](index.md#change-your-password) page. The old password isn't asked for. |
| **I lost my authenticator app** | Sign in with your password, then type a [backup code](second-steps.md#backup-codes) in place of the app's code. A sign-in with a passkey doesn't ask for the app at all. |
| **I have a setup link** | Open it and set new credentials there. A setup link works once. |

:::tip[Prepare for this day now]
A second passkey and a set of backup codes kept outside the account mean
you never need your provider. See [Passkeys](index.md#passkeys).
:::

## Ask your provider

The server's administrator chooses what this part shows, the same for
every account on the server:

| The page shows | What you can do |
| --- | --- |
| A form with **Ask for help** | Type your username, select what happened, and send the request. This is the default. |
| A text with contact details | Use them, e.g. a help desk address. |
| Nothing | Only the self-help in **Try these first**. Contact your provider the usual way. |

### The request

A request tells your provider that you can't sign in, and why, from a
fixed list of reasons. There's no free-text message.

Two facts protect your account:

- **A request changes nothing on your account.** It doesn't stop your
  password or sign out a session, so a stranger can't use the page to
  lock you out.
- **The page gives the same answer for every username**, including one
  that doesn't exist, so it doesn't reveal which accounts exist.

After a request, the panel:

- tells your hosting provider, in their panel and with an alert on their
  devices, and the server's administrator;
- emails your [System Mailbox](../email/system-mailbox.md), so if you
  didn't ask, you know somebody else did;
- adds a row to your [account activity](account-activity.md).

:::caution[Your provider must confirm that you asked]
The panel doesn't verify who sends a request, so your provider can
contact you through a channel they already trust, e.g. a phone call,
before sending a setup link. Don't give a setup link or a password to
someone who calls you and asks for it.
:::

### The answer

| Answer | What you get |
| --- | --- |
| A setup link | A new [setup link](../getting-started/your-setup-link.md). It stops your old password and signs out every session; you then set new credentials yourself. |
| A new password | Your provider sets a password and gives it to you. Change it after you sign in. |
| Handled | Your provider helped you another way. |
| Declined | Your provider isn't helping. The email can tell you why. |

Your provider gives you the link or the password directly, e.g. by phone or
at an email address they know. The panel also records the answer in your
System Mailbox, but you can open that only after you're signed in again. If
you hear nothing, contact your provider the usual way.

A request also closes when you sign in, when your password changes, and
when your provider makes you a setup link. You can have one open request;
asking again adds to it. A request nobody answers closes after 14 days.

:::note
The page accepts only a few requests per day for one username, and from
one address.
:::
