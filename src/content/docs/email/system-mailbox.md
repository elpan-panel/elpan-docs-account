---
title: System Mailbox
description: "The one mailbox every account has, for mail the account generates or must receive: security and problem notices from the panel, the output of scheduled jobs, and postmaster@ and abuse@ for each domain. You read it from the panel, and it keeps mail for 30 days."
sidebar:
  order: 4
---

Some mail goes to your account rather than to a person: the panel's own
notices, the output of your scheduled jobs, and the `postmaster@` and
`abuse@` addresses every domain must answer.

The **System Mailbox** is where all of it collects. Each account has
exactly one, whether you open it or not.

:::caution[Look here from time to time]
The panel sends its warnings to this mailbox: somebody tried to sign in,
a mailbox was stopped for sending spam, a deployment failed. If you never open
it, you don't see them. You can
[forward them to a mailbox you read](#get-these-messages-in-another-mailbox).
:::

Two things set it apart from an ordinary mailbox:

- **It has no password.** The only way in is from this control panel, so
  there's no separate credential to manage or lose.
- **It isn't one of your [domain addresses](./addresses.md).** It
  doesn't appear in the address list and belongs to no single domain. You
  reach it from **Email & Identity → System Mailbox**.

## What it collects

| Source | Notes |
| --- | --- |
| **`postmaster@` and `abuse@` for every domain you host** | The email standards require both on every domain, and some services depend on them, e.g. a certificate authority that verifies a domain by email, or a person reporting abuse. The mail for all your domains arrives here, with nothing to set up per domain. |
| **Security of your account** | A changed or leaked password, a new device or authenticator app, a refused sign-in, and a request for sign-in help. |
| **Problems with your mail** | A mailbox [held for review](./outgoing-quarantine.md), mail your programs [couldn't send](./sendmail-failures.md), a forwarder whose destination refuses mail, and mail that waits because [your own server](./relay-to-your-own-server.md#when-your-server-stops-altogether) doesn't take it. |
| **Problems with your websites** | A failed [deployment](../git/deployment-builds.md), and security advisories for the [applications](../web-hosting/applications.md) you have installed. |
| **Problems with your certificates** | A [certificate](../domains-and-services/certificates.md) of your own that ends within 30 days and again within 7, and a domain that has had no trusted certificate for a day or longer for a reason you can correct. |
| **Changes to your domains and databases** | A domain that was added or moved, and the end of a [database upgrade](../development/upgrade-a-database.md). |
| **The output of your scheduled jobs** | Anything a [scheduled job](../system/task-scheduler.md) prints, unless you redirected or suppressed the output. A nightly job that fails leaves something here for you to read. |

:::note[`postmaster` and `abuse` are reserved]
The panel answers them for you, so you can't create a domain user, a
forwarder, or any other address with either name on your domains. Every
other name is yours.
:::

## Read the mailbox

The **Open system webmail** button opens webmail in a new tab, already
signed in; the panel authenticates you, so webmail asks for no password.

This is a separate session from your domain users' webmail, so opening
one doesn't sign you out of the other.

:::note[Webmail is the only way in]
There's no IMAP password for this mailbox and no
[app password](./addresses.md). By design, you reach it through the
panel or not at all.
:::

### Reply to a message

You can't send mail *from* the mailbox's own address. It exists to
receive; mail claiming to come from it would fail authentication at the
receiving end.

When you reply, webmail lets you send as `postmaster@` or `abuse@` on one
of your own domains. You choose the address while writing. That's the
right address for answering an abuse report or a certificate validation
message.

### Get these messages in another mailbox

Do this once, and the panel's warnings reach a mailbox you read every day:

1. Select **Open system webmail**.
2. In webmail, select **Settings**, then **Forwarding**.
3. Choose **Send copy to**, and enter the address you read.
4. Set **Status:** to **On**, and select **Save**.
5. Send a test message to `postmaster@` on one of your domains, and check
   that it arrives.

**Send copy to** keeps every message here too, for 30 days. The forward
is a [Sieve filter](./sieve-filtering.md) of this mailbox.

## Retention

:::caution[Mail here is deleted after 30 days, and you can't change this]
The mailbox holds machine-generated notices whose value drops quickly,
and it shares your account's storage quota. Unlimited job output would
take the space your real mail needs.

To keep a message, move it somewhere else or forward it with a
[filter rule](./sieve-filtering.md) before it's deleted.
:::

## Before you have a mail service

The mailbox collects mail as soon as your account exists. A scheduled job
on an account that hosts only websites still delivers its output here.

:::note
Webmail is served from a mail service's hostname, so until you add a
[Mail service](../domains-and-services/services.md) to one of your domains
there's nowhere to *read* the mail. The page says so, and the button
appears once a mail service exists.
:::
