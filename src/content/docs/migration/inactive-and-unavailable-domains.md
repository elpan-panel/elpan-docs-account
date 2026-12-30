---
title: Inactive and unavailable domains
description: The states a domain takes while it moves, as the Domains page shows them. An inactive copy, a temporarily unavailable domain, a domain handed over to another server, what each serves, what you can change, and the Activate, Make available again and Remove buttons.
sidebar:
  order: 7
---

A domain name can exist in more than one account of a server while it
[moves](move-a-domain.md), but only one copy serves it. **Domains** marks
every copy that doesn't, and the domain's own pages say what it is and what
you can do with it.

| Badge on **Domains** | What it is | What it serves |
| --- | --- | --- |
| none | An active domain. | Everything, as any domain. |
| **Temporarily unavailable** | The domain is stopped for a while: a move's last copy is running. | Mail gets "retry later", websites and webmail a maintenance page, mail apps a temporary failure. Its DNS is published as it was. |
| **Temporarily unavailable** and **Handed over** | The domain moved to another server, and stays stopped here for good. | The same, and nothing of it is written to its DNS any more, except a [stand-in](to-another-server.md#at-the-switch-the-stand-in). |
| **Inactive copy** | A copy that doesn't serve the name: being filled by a move, or what a move left behind. | Nothing at all. Another account, or nobody, holds the name. |

In each of these states the domain is read-only: its records, services and
mailboxes can't be changed, in the panel or through the API, which answers
`403` `domain-not-active`. A tool you approved to move the domain is the
exception, for the copy it made.

Every copy counts against your
[domain limit](../getting-started/quotas-and-limits.md#domain-limit),
inactive ones included, until you remove it.

## Temporarily unavailable

A move's `switch` makes the giving domain unavailable while it copies what
changed, under a *lease*: the domain's pages say when it becomes available
again by itself, unless the tool says otherwise. The tool renews the lease
while it works, and lets it go once the domain has moved. If the tool
stops, the lease runs out and the domain is active again in your account.

**Make available again** ends it at once: the domain takes mail, serves its
websites and lets its mailboxes sign in again, and the move in progress
stops there. Its databases follow when their own lease runs out.

## Handed over

A domain moved to another server is *handed over* here: unavailable with no
lease, so it never becomes active again by itself. You get a notice in your
system mailbox when that happens. It's meant to be removed, once the domain
works at its new server.

Two things may still be going on:

- **A stand-in**: where this server hosts the domain's DNS and the
  registrar still names this server's name servers, they answer with a copy
  of the new server's records. The domain's pages say so, and whether the
  registrar still sends resolvers here. Remove the domain only when it no
  longer does, and a day or two later; see
  [After the registrar change](to-another-server.md#after-the-registrar-change).
- **A move that stopped half-way**: the domain is unavailable here and not
  yet active at the new server. **Make available again** brings it back
  here.

:::danger[Make available again on a handed-over domain]
Use it only if the move didn't finish and the other server doesn't serve the
domain. If it does, both servers take mail for the domain, and this server
writes its DNS again over the other server's records. The confirmation says
so.
:::

## Inactive copy

An inactive copy is either the copy a move is filling in your account, or
the copy a move left in the account the domain left. Nothing of it is
served, its certificates aren't renewed, and nothing is written to its DNS.

A copy made for a move from another server also shows **Activate**, as long
as no account of this server holds the name: for the case where the other
server let the domain go, and the tool stopped before it activated the copy.
You also get a notice in your system mailbox when such a copy is made.

:::danger[Activate]
Activate a copy only if the move is finished and the other server no longer
serves the domain. Otherwise both servers serve it, mail can land on either,
and the two write over each other's DNS records.
:::

A copy left by a move on this server has no button: it becomes active again
only by a move back, `elpan-migrate back`.

## Remove a copy

**Remove** takes an inactive or handed-over copy out of your account like
any [domain removal](../domains-and-services/remove-a-domain.md): its mailboxes with their mail,
its services, its records. It touches nothing of the copy that holds the
name: the domain keeps working wherever it's active, and a zone at
Cloudflare or deSEC stays as the active copy wrote it. Your folders and
databases stay, as with any removal; remove those you no longer need
yourself.

Removing needs what any domain removal needs: adding and removing domains
allowed on the server, and a domain limit other than 0. A copy that is only
**Temporarily unavailable** isn't offered for removal until it's available
again.

## From a script

`GET /api/v1/dns-zone-services/{id}/availability` answers a domain's state:
`availability` is `active`, `unavailable` or `inactive`, with `leaseUntil`
and, for a domain that moved between servers, the delegation the registrar
shows. Any API key with `dns:readonly` reads it.
