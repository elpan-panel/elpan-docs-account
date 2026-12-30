---
title: Set up email on your domain
description: The Mail service and the DNS that modern email needs are already on your domain. Create your first mailbox and connect a mail app.
sidebar:
  order: 2
---

To send and receive mail as `you@example.com`, create a mailbox. The
services behind it and the DNS records that make your mail deliverable are
already in place.

## 1. The Mail service is already there

Every domain comes with a **Mail** service on the domain itself and a *mail
server*, by default on `mail.example.com`: the host your users' mail apps
connect to and where webmail runs. You create neither.

So your DNS zone already has every record mail needs: **MX**, which says
where your mail is delivered, and the records that prove to other providers
that your mail is really yours (**SPF**, **DKIM**, **DMARC**), with a few
more. The panel writes them and keeps them up to date when you change a mail
setting. You don't need to do anything with them.
[Sender verification](../email/sender-verification.md) explains each record
for those who want to know.

:::note[Mail on a subdomain]
The one case where you create a Mail service yourself, e.g. for
`you@team.example.com`: open **Services**, select the domain, and create a
**Mail** service on it. The rest of this guide applies the same way.
:::

## 2. Create a mailbox

A mailbox belongs to a *domain user*: a person with a sign-in separate
from your panel account. Open **Email & Identity → Addresses**, choose the
domain, select **Create**, and choose **Domain User**.

:::note[You never see their password]
The panel gives you a single-use **setup link** to pass on, and the user
chooses their own credentials.
[Invite a domain user](invite-a-domain-user.md) says how to pass it on.
:::

Not every address needs a mailbox: a forwarder, a group, a send-only
address, or an address that refuses mail is lighter. See
[Addresses](../email/addresses.md).

## 3. Connect a mail app

Your domain users have three ways in, all from their sign-in portal on your
domain:

- **Webmail**, available immediately at the mail server domain.
- **A client that sets itself up.** Thunderbird, Apple Mail, and other
  modern clients find the servers and ports from the email address alone,
  then ask for a password.
- **A client set up by hand**, with the settings the portal shows.

In a mail app, we recommend an **app password** instead of the user's own
password: one per app, created in the portal, and revoked on its own if a
phone is lost. If your [policy](../domain-users/authentication-policy.md)
accepts only app passwords, the user's own password doesn't work in a mail app
at all.

[Mail clients & webmail](../domain-users/mail-clients-and-webmail.md)
covers the details, including the Apple configuration profile for iOS and
macOS.

If your first messages land in the recipient's spam folder, see
[When your mail goes to spam](../email/when-your-mail-goes-to-spam.md).

## 4. Get the panel's warnings

The panel sends its warnings about your account to your
[System Mailbox](../email/system-mailbox.md): a refused sign-in, a mailbox
stopped for sending spam, a request for help from a user who can't sign
in. Now that you have mail, forward them to the mailbox you read every
day: [Get these messages in another
mailbox](../email/system-mailbox.md#get-these-messages-in-another-mailbox).

## If your mail is at another provider today

Set everything up here before you switch, so no message is lost:

1. Create every address here first: mailboxes, forwarders, and groups.
2. Change the domain's MX record to this server, or its name servers. A
   change of name servers moves the website and every other record of the
   domain too, so do it only when they are ready here: see
   [Add a domain](../domains-and-services/add-a-domain.md).
3. For a few days, look at the old mailboxes too: some senders use the old
   address for a while.
4. To bring the old messages along, add both the old and the new mailbox to
   a mail app that uses IMAP, e.g. Thunderbird, and copy the folders from one
   to the other. Do it before you end the contract with the old provider.

A whole account from a cPanel server can be
[imported](../migration/import-a-cpanel-account.md)
with its mail instead.

## If your DNS is hosted elsewhere

This guide assumes this server serves your domain's zone. If your DNS stays at
another provider, the panel shows the records under **DNS Records** for you to
copy across, and again when you change a setting they come from. The DKIM
records you copy once: they stay the same when the server replaces its key.
Hosting the zone here avoids the copying entirely. Two of the records are the
`autoconfig` and `autodiscover` names mail apps and Outlook look up: see
[Automatic
configuration](../domain-users/mail-clients-and-webmail.md#automatic-configuration).