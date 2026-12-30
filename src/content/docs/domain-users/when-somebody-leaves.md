---
title: When somebody leaves
description: What to do with the mailbox of an employee or a colleague who leaves. Stop their access, keep the mail you need, and decide where new mail goes.
sidebar:
  order: 5.6
---

Do the first step on the day they leave. The rest can wait until you've
decided what to do with the mail.

:::danger[Don't delete the domain user first]
Deleting the user removes the mailbox. Its data waits in
[Email Trash](../email/email-trash.md) for one week and is then gone.
:::

## 1. Stop their access

Open the user under **Addresses** and choose **Lock Down Domain User**.

- Keep the measures that are selected, so that the password, the app
  passwords, the passkeys, and the devices all stop working.
- Also select **Remove Sieve Script**, which removes the user's mail
  filters. A filter can forward the mail to a private address, and it goes
  on doing so after a password change.
- **Reset Credentials**, one of those measures, makes a new setup link.
  Don't pass it on: nobody can sign in without it.

Then, on the same user:

- remove their [groups](groups.md), so they no longer receive or send as a
  shared address
- revoke what's listed under **Connected Apps**
- delete their [shares](../files/shares.md), if they have any

The mailbox still receives mail.

:::note[Look outside the mailbox too]
The person may have a user of their own in your website, e.g. in WordPress,
an [SSH key](../system/ssh.md) in your account, or passwords that several
people share. Remove or change those as well.
:::

## 2. Take what you need from the mailbox

**Sign in as**, in the user's list of actions under **Addresses**, opens the
user's sign-in portal as that user, and webmail opens from there. Forward
what somebody else needs.

:::caution
You're reading another person's mail. Check what the law and your own
agreements with them allow.
:::

## 3. Decide where new mail goes

An address is one thing at a time, so delete the domain user before you
create the address again as something else:

| You want | Create, with the same name |
| --- | --- |
| Colleagues on your domain to get the mail and answer as that address | A [group](groups.md), with them as its members. One colleague is enough. |
| Somebody on another domain to get the mail | A [forwarder](../email/addresses.md#forwarder) to their address |
| Senders to learn who to write to instead | A [rejector](../email/addresses.md#rejector) with a message |
| Nothing | Nothing. Senders get an error. |

If you aren't ready to decide, leave the mailbox as it is. It's locked, and it
goes on receiving.

## 4. Keep a copy of the old mail

Before you delete the user, you can download the mailbox's latest snapshot
from [Backups](../files/backups.md): each domain user is a backup asset of
its own. It has the mail up to that snapshot, without the Spam and Trash
folders.

After you delete the user, open **Email Trash** within one week and
**Download** the mailbox. Keep the file somewhere safe outside your account.
[What's in the file](../email/email-trash.md#what-you-download) explains the
format.
