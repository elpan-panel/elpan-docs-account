---
title: Approve a move
description: How you let elpan-migrate into an account to move domains. The code and the device page, the fresh sign-in, what you choose when you give domains and when you receive them, what the approval allows, how long it lasts, and how to end it.
sidebar:
  order: 3
---

The tool that moves domains has no password of its own and never asks for
yours. Instead, each account's owner approves it in their own panel, and
chooses there what it may touch. The tool works with exactly that and
nothing more.

## The code

The tool asks the receiving account first, so that the giving side's page
can say where the domains go. For each side it prints an address and a
code:

```
Receive at control.srv1.siargao-systems.test
  Open  https://control.srv1.siargao-systems.test/device   and enter  KQFP-XZRN
  Waiting for the approval …
```

Open the address in any browser, on any device, sign in to the account the
domain goes to (or comes from), and enter the code. The tool also prints a
link with the code already in it. A code works for ten
minutes. The tool waits, and goes on once you approve.

With both accounts on one server, the two codes are for the same panel:
approve the first signed in as the receiving account and the second as the
giving account. A private browser window keeps the two sign-ins apart. The
tool refuses two approvals by the same account.

Before the page shows anything, the panel asks you to
[confirm your identity](../password-and-security/index.md#confirm-that-it-is-you)
with your password or a passkey.

:::caution[Approve only a code you asked for]
Somebody who sends you a code and a link is asking you to hand them your
domains. Approve only a code that a tool you started is showing you, and
check **Asked from** on the page: it's the address the tool runs from.
:::

## Giving: Give domains to another account

The giving page opens with the application (**elpan-migrate**), your
account, **Asked from**, and the **Receiver**: the account and panel the
tool says it moves the domains to, e.g. `sumba at
control.srv1.siargao-systems.test`, or `a file (shop.zip)` for an
[export](export-a-domain-to-a-file.md). The page shows what the tool says,
and the panel can't check it.

Then you choose:

| Section | What you choose |
| --- | --- |
| **Domains** | The domains to give, each with its number of mailboxes. Inactive copies aren't listed. |
| **Folders of your home directory** | The folders that go with them. The document roots of the chosen domains' websites are checked for you. Add others, one per line, relative to your home directory. |
| **Databases** | The databases that go with them. Those of the web applications on the chosen domains are checked for you. |

**Give everything in this account**, above them, is for
[moving the whole account](move-your-account.md#approve-it):
it covers every domain, the whole home and every database, and makes the
choices below unnecessary.

Uncheck what shouldn't go: a folder or database that isn't checked can't be
read under this approval. A database belongs to one domain's move: with
several domains, the tool copies it with one of them, and `plan` says which.

**What you approve** sums it up:

- everything of the chosen domains can be read, credentials included:
  password hashes, second factors, app passwords, private keys;
- the chosen folders and databases can be read and copied;
- the chosen domains become unavailable during the last copy, and the
  chosen databases read-only;
- nothing in the account is changed or deleted beyond that and handing the
  domains over. What is left afterwards, you remove yourself.

A domain that already moved to another server and still answers for it
there (a [stand-in](to-another-server.md#a-domain-whose-dns-this-server-hosts))
is listed apart, **for the stand-in only**: checking it lets the tool keep
that answer current, and nothing else.

## Receiving: Receive domains into this account

The receiving page lets the tool create the domains in this account, with
their DNS records, websites, mailboxes and their credentials, folders and
databases. They stay inactive until the move is finished, and each counts
against your domain limit.
**Receive a whole account** is for
[a whole account](move-your-account.md#approve-it)
coming in.

With a [domain limit](../getting-started/quotas-and-limits.md#domain-limit)
of 0, or adding and removing domains turned off on the server, the account
neither gives nor receives a domain. The giving page is refused if the
account has one. The receiving page says that no domain can come in, and
approves only **Receive a whole account**, for an account without domains.

The tool makes new folders and databases, and refuses to use any the
account has already. **Replace what this account has already** is the
exception: tick a folder or database there, and the tool may write over it.
That's what [moving a domain back](move-a-domain.md#move-it-back) needs,
since the account still has the folders and databases the domain left
behind. It also serves a move into an account that already has the site's
folder.

:::danger[Ticked content is replaced]
Files in a ticked folder are overwritten or deleted, and a ticked database
is emptied and filled again. Nothing undoes it but a backup. Nothing is
ticked unless you tick it.
:::

The page lists the folders of the account's websites and web applications,
each with its domain, and every database; **Other folders** takes more. A
ticked database is never deleted by the tool; it can be made writable again
and given the giver's password.

## How long an approval lasts

An approval lasts seven days. It ends sooner when you end it, and everything
the tool made with it ends at once: its access to the API, and the SSH keys
it used to copy mail and files. A domain it made unavailable becomes
available again when its lease runs out.

Approvals are listed under **Integrations → OAuth → Connected apps**, with
the direction, the domains, folders and databases. Disconnect one there to
end it. `elpan-migrate forget` ends both approvals of a move from the
tool's side.

A move that takes longer than seven days, such as waiting for a registrar,
needs a new approval; the tool says so and asks again.

## What your account records

Each step is a row in your [Account Activity](../password-and-security/account-activity.md):

| Row | Recorded when |
| --- | --- |
| **Domain transfer authorized** | You approve. The row names the domains given, or the folders and databases ticked to be replaced. |
| **Transfer access opened** | The tool gets an SSH key to copy mail or files, as which user, until when, with the key's fingerprint. |
| **Transfer credentials** | The tool reads or writes the credentials of a mailbox, application, database or the like, with the names of the fields. |

:::note[Your provider can approve for you]
A provider signed in to the panel as you can approve a move, without the
identity confirmation. The page says so, and your provider's log records
the approval as made in such a session. Like everything such a session
does, it isn't on your Account Activity page.
:::
