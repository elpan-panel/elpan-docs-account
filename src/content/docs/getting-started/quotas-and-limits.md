---
title: Quotas and limits
description: "The limits on your account and your mailboxes. Storage, bandwidth, memory, CPU, processes, outgoing connections, mail sending rates, mailing lists, lockdown, domains, deployments from git, app servers, git servers, Matrix servers, the AI budget, AI Site Builder's credits, and where the database limits are."
sidebar:
  order: 5
---

Many accounts share one server, so each account has limits, and one
account can't take what the others need. The limits are separate, and each
one does something different when you reach it. Knowing which one you
reached tells you what to do.

## Account-level resources

Your account as a whole is capped on:

| Limit | Covers |
| --- | --- |
| **Storage** | Everything your account keeps on the server: the files in your home directory, your mail, your websites' logs, your temporary files in `/tmp`, your databases, and your mailing list archives. |
| **Bandwidth** | What your account and the internet exchange, if your provider set a limit. When it is used up, your websites may stop until there is more: [Bandwidth](../insights/bandwidth.md#when-your-bandwidth-is-used-up). |
| **Memory**, **CPU** | All your processes together: app servers, containers, cron jobs, and terminal sessions. |
| **Process count** | How many processes can run at once. |

Disk reads and writes have no cap. Your account has a share of them
instead: when the disk is busy, accounts take turns by their share, and
when it isn't, you get all you ask for. See
[Resource Usage](../insights/resource-usage.md).

**Resource Usage** shows your use against each cap; **Processes** shows
what's using them right now.

:::tip[When an app stops for no clear reason]
At the memory or process cap, a process usually fails to start or is stopped
by the system. Look at those two pages first.
:::

## Outgoing connections

Your programs can connect to other servers on the internet, with one
exception: they can't send mail straight to another mail server on port 25.
A script that sends mail uses the system `sendmail` command (PHP's
`mail()` does), or signs in to your mail server on port 587 or 465 with a
mailbox and its [app password](../domain-users/mail-clients-and-webmail.md). Both go through
the sending limits below.

## Mailbox quotas

**Each mailbox has its own disk quota**, set per domain user as a size:
`5Gi` is 5 GiB, and `5G` is 5 GB, 7% less. It's a second
limit inside your account's storage, not extra space: the mail in every
mailbox also counts against your account. At 80% and at 95%, the mailbox
itself gets a message that says so, once each, and its row under
**Email & Identity** shows a badge. A full mailbox refuses new mail
with a clear temporary failure to the sender; your other mailboxes and your
website aren't affected.

:::note
A quota stops a mailbox from growing past a size; it never makes one
smaller. To recover space from a mailbox nobody reads, also set a retention
period. See [Delete old mail](../email/deleting-old-mail.md).
:::

## Mail sending limits

Two separate sending limits are always in effect. An empty setting means
"use the default", never "unlimited".

| | Per-sender limit | Per-account `sendmail` limit |
| --- | --- | --- |
| **Applies to** | Each mailbox and each send-only address. | Mail your programs hand to the system `sendmail` command: PHP's `mail()`, a contact form, a cron job. |
| **Scope** | That one sender. | One shared bucket for all your sites and domains, since such a send has no mailbox login of its own. |
| **Over the limit** | Delayed or temporarily refused; it recovers on its own. | **Refused and dropped**; the direct path has no queue to hold it. |
| **Where a refusal appears** | Nowhere separate. | [Sendmail Failures](../email/sendmail-failures.md). |

Sending limits exist for one common reason: a burst of outgoing mail usually
starts with a compromised password or script, and an uncapped sender can
destroy a domain's reputation in minutes.

:::tip[If a legitimate use needs more]
Raise that sender's limit rather than working around it. The `sendmail`
default, set per account by your provider, is generous enough for normal
application mail; it caps a runaway program, not ordinary sends.
:::

### Lockdown

**Lockdown** is for a mailbox you judge compromised: it stops the mailbox
from sending, invalidates existing sessions, and resets the credentials,
issuing a new [setup link](invite-a-domain-user.md) to the user. The
panel keeps each domain user's lockdown history. See
[Manage domain users](../domain-users/managing-domain-users.md).

## Mailing list limits

Your provider also sets four limits for
[mailing lists](../email/mailing-lists.md):

| Limit | Default | When you reach it |
| --- | --- | --- |
| Mailing lists | 100 per account | The panel refuses a new list. |
| Members per mailing list | 10,000 per list, whatever their status | The panel refuses the new members, adding none of the addresses you gave. |
| Addresses at a time | 1,000 in one **Add Members** or one API request | The panel refuses the whole paste. Add the addresses in smaller parts. |
| Message size | 10 MiB per post | The mail server refuses the post. |

The panel and the API tell you which limit you reached and its value. Each
list's page shows its members against the limit and the largest post it
accepts.

:::note[Why a list post has its own size limit]
The list sends one copy of a post to each member. A 10 MB post to 1,000
members is 10 GB of outgoing mail.
:::

## Domain limit

Your provider sets how many domains you can hold if you
[add domains yourself](../domains-and-services/add-a-domain.md). Every
domain counts, the ones your provider added included, and so does an
[inactive copy](../migration/inactive-and-unavailable-domains.md)
of one that is moving in or out. **Domains** shows
your count against the limit, e.g. "2 of 3 domains". With a limit of 0
you can neither add nor remove domains; your provider does both.

## AI budget

The [AI Assistant](../ai/ai-assistant.md) runs against a usage budget your
provider grants: a spending allowance that refills over time.

- **No budget:** the assistant is off for the whole account.
- **Empty budget:** the assistant pauses until it refills.
- **Either way,** you can still read past conversations.

[AI Usage](../insights/ai-usage.md) shows what the assistant and AI Site
Builder used each month.

## AI Site Builder

[AI Site Builder](../ai/site-builder/index.md) runs on an allowance, credits, or
both, separate from the AI Assistant's budget. Without either, it's off for
your account; when they run out, a run finishes what it started and
stops, and your published sites keep working. See
[Credits and allowance](../ai/site-builder/credits.md).

A site's history of versions is kept in your home directory and counts
against your storage.

## Deployments from git

Your provider sets how many [deployments from git](../git/deploy-from-git.md)
your account can have, with none meaning the feature is off, the time
limit of one run, and how many [previews of pull requests](../git/pull-request-previews.md#the-accounts-limit)
your account keeps at once. A run past its time limit is stopped and fails; the live
release keeps serving. Builds run inside your account's memory, CPU and
process limits, and every release counts against your storage.

## App servers

Your provider sets how many [app servers](../web-hosting/app-servers.md)
your account can have, with none meaning the feature is off, and how long
one goes without a request before it stops. Git servers and Matrix servers
stop after the same time, and don't count as app servers here.

## Git servers

Your provider sets how many [git servers](../git/git-server.md)
your account can have, with none meaning the feature is off. What they
store counts against your storage.

## Matrix servers

Your provider sets how many [Matrix servers](../domain-users/matrix-server.md)
your account can have, one for each mail domain, with none meaning the
feature is off. Messages and files count against your storage.

## Database limits

Each MariaDB and PostgreSQL database has its own limits on how many
connections may be open to it at once and how long one statement may run.
They're limits of the database, not of your account: see
[Database limits](../development/database-limits.md).

## Where the limits come from

Your hosting provider sets all of these per account. Mailbox quotas you set
yourself, within your allowance.

The panel itself charges nothing. What your plan costs, and whether you can
buy more of a limit, is between you and your provider.

:::note
If a limit doesn't fit your workload, talk to your provider. There's no way
around it: the limits are enforced below the level your processes run at.
:::
