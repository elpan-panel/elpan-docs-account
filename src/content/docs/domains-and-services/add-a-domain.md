---
title: Add a domain
description: Add a domain to your account yourself. The Domains page and your domain limit, the two ways to show that the domain is yours, how long the checks take, and what to change at your registrar afterwards.
sidebar:
  order: 1.5
---

**Domains**, under **Domains & Services**, lists the domains your account
holds and adds new ones. Before it adds a domain, the panel asks you to
show that you control it, so another account on the same server can't take
your domain's mail and website by typing its name first.

Your hosting provider decides whether you can add domains, and how many.
With a limit of 0 your provider adds and removes your domains, and you do
neither.

## Your domain limit

The top of **Domains** shows how many domains you hold against your limit.
Every domain you hold counts, the ones your provider added included. A
request that is still waiting for proof doesn't count, but only a few can
be open at once: two more than the domains you have room for, or 20 if you
have no limit.

## Ask for a domain

Select **Add a domain**, type the name, e.g. `example.com`, and select
**Continue**. The panel refuses a name at once when:

- it's a public suffix, such as `com` or `co.uk`, which nobody can hold;
- it's a domain already on this server, or a name inside one that someone
  else holds: only the holder of `example.com` can add `shop.example.com`;
- the name, or the `mail.` or `accounts.` name that every new domain needs,
  is already in use on this server, by you or by someone else;
- your limit is reached.

Otherwise the panel opens a request, shown as **Waiting for proof**, and
its page tells you how to show control.

A domain that is in another account, on this server or another, comes with
its mail and websites by a [move](../migration/move-a-domain.md) instead,
which its owner approves.

:::tip[A name below one of your domains needs no proof]
With `example.com` in your account, you can add `shop.example.com` as a
domain of its own without a proof: you control it already. It counts
against your limit.
:::

## Show that you control the domain

The request's page offers two proofs under **Show that you control the
domain**. Either one is enough, and the panel tries both on every check. Some
servers have no name servers of their own: the page then says to use the TXT
record, and the domain's DNS [stays at a DNS
provider](../getting-started/dns-is-managed-for-you.md#if-your-dns-is-hosted-elsewhere).

| Your domain today | Use |
| --- | --- |
| Has a website or mail that works | [The TXT record](#either-a-txt-record). Your website and mail keep working while you set things up here. |
| Has no website and no mail, e.g. you just bought it | [The name servers](#or-point-the-name-servers-here). |

Both are changed where the domain's DNS is managed today. That is usually
your *registrar*, the company you bought the domain from and pay each year
to keep it, unless you moved the DNS to another provider.

### Either: a TXT record

Use this one when the domain's DNS is hosted somewhere today, e.g. at your
registrar or at a DNS provider. Add the record the page gives you there:

| Name | Type | Value |
| --- | --- | --- |
| `_elpan-verify.example.com` | TXT | The token, 26 lower-case letters and digits, e.g. `5i7gps5hft5l7zmzsgszws6gqi`. |

- **The value is the token alone**, with no prefix. Other TXT records at
  the same name don't matter.
- **Every name server must have it.** The panel asks each of the zone's
  name servers directly. While one of them doesn't have the record yet, the
  check waits; a name server that doesn't answer at all is left out.
- **For a name below a domain hosted elsewhere**, e.g. `shop.example.com`
  while `example.com` is at a DNS provider, add the record in the
  `example.com` zone, at `_elpan-verify.shop.example.com`.
- **Each request has its own token.** A new request, after one expired or
  was cancelled, has a new token: change the record.

Once the domain is added, the record isn't checked again: remove it.

### Or: point the name servers here

Use this one when the domain has no DNS host, e.g. a name you just
registered, or when you're moving its DNS here anyway.

:::danger[Not for a domain with a working website or mail]
This server answers for the domain only once the domain is added and its
website and mailboxes exist here. If you change the name servers first, the
website and mail you have today stop. Use the TXT record, set everything up
here, and change the name servers last.
:::

At the registrar,
set the domain's name servers to the ones on the page, e.g.
`dns1.<server>` and `dns2.<server>`, and to no others.

The panel asks the zone above the domain, e.g. the `.com` name servers for
`example.com`. The proof holds when all of them delegate the domain to this
server's name servers and to nothing else; a list that mixes these with
other name servers doesn't count.

:::note[Name servers already pointing here]
If the domain's name servers point at this server already, no TXT record
can be published: this server answers for the domain only once it's added.
The name server proof covers that case, and the check says so.
:::

## How long it takes

| | |
| --- | --- |
| **Check now** | Checks at once and takes up to 20 seconds. One request can be checked once a minute, and the account 30 times an hour. |
| **Adding the domain**, once a proof holds | Usually less than a minute, longer on a busy server. You can leave the page: the work goes on without it. |
| **The panel's own checks** | Every 5 minutes in the first hour, every 30 minutes until the end of the first day, then every 2 hours. |
| **The end of a request** | 7 days after you asked, a request with no proof becomes **Expired**. Ask again to start over, with a new token. |

A TXT record is usually seen within minutes, as soon as the DNS host
publishes it. A change of name servers at a registrar can take hours.

If the server restarts while your domain is being added, the panel goes on
with it within about 15 minutes and tells you by mail how it ended.

**What the check saw** says what each proof found on the last check, e.g.
that there's no TXT record yet at `_elpan-verify.example.com`, or that the
domain is delegated to other name servers. When one of the panel's own
checks adds the domain, you're told by mail, in your
[System Mailbox](../email/system-mailbox.md).

**Cancel** stops the checks. You can ask for the domain again later, up to
20 new requests an hour.

## Once the domain is added

The request becomes **Added**, and the domain is in your account with what
every new domain comes with: [What a new zone comes
with](introduction.md#what-a-new-zone-comes-with).

:::caution[Added doesn't mean served here]
The domain's mail and website reach this server only once its name servers
point here. With the TXT proof, the old DNS host still answers for the
domain.
:::

For most domains, the next step is this: create the website and the
mailboxes here, then change the name servers at the registrar to the ones
the request's page showed. From then on the panel keeps every DNS record up
to date for you.

You can also keep the DNS where it is and copy the records there instead
([If your DNS is hosted
elsewhere](../getting-started/dns-is-managed-for-you.md#if-your-dns-is-hosted-elsewhere)),
but then you copy them again after some changes.

[DNSSEC](../getting-started/dns-is-managed-for-you.md#dnssec) is optional,
and you can add it later: it needs the DS record from the zone's
**Delegation** tab at the registrar, copied exactly.


A proof can hold and the domain still not be added, e.g. when another
account on the server added the same name first, or your limit was reached
in the meantime. The request is then **Failed**, and its page says why.

Two other cases you may see:

- **Someone holds a domain below yours.** Asking for `example.com` while
  another account on the server holds `shop.example.com` is allowed, with
  proof, and the request warns about it under **Good to know**: their
  domain stays theirs and keeps answering for its own names.
- **Two accounts ask for the same name.** Both requests stay open, and the
  first one to show control gets the domain. The other one fails.

## From a script or an AI tool

The [REST API](../integrations/api.md) does the same with an API
key: `dns:readwrite` to ask, check and cancel, `dns:readonly` to read.

| Method and path | What |
| --- | --- |
| `POST /api/v1/domain-claims` | Ask for a domain: `{"data": {"type": "domain-claims", "attributes": {"name": "example.com"}}}`. Answers `201` with the request, its `txtRecordName`, `txtRecordValue` and `nameservers`. A name that already has an open request returns that one. |
| `GET /api/v1/domain-claims`, `GET /api/v1/domain-claims/{id}` | The requests, with `state` (`pending`, `verified`, `provisioned`, `failed`, `expired`, `cancelled`), `method` (`txt`, `ns`, `parent-domain`), `lastResult` and `nextCheckAvailableAt`. |
| `POST /api/v1/domain-claims/{id}/checks` | **Check now**. |
| `DELETE /api/v1/domain-claims/{id}` | **Cancel**. |

A proof that holds makes the request `verified`: the domain is being added,
and you can't use it yet. Read the request again every few seconds until it
is `provisioned`, with the domain's `dnsZoneServiceId`, or `failed`, with
the reason in `lastResult`. A name below one of your domains is `verified`
in the answer to the `POST` that asks for it.

| Status and `code` | When |
| --- | --- |
| `422 domain-refused` | The name is refused, for one of the reasons in [Ask for a domain](#ask-for-a-domain). |
| `422 limit-exceeded` | `meta.limit` is `dnsZones` for your domain limit, or `openDomainClaims` for too many open requests. |
| `403 domain-self-service-disabled` | You can't add or remove domains: adding and removing domains is turned off on this server, or your domain limit is 0 and your provider adds and removes your domains. `detail` says which. |
| `429 rate-limited` | Too many requests or checks; `Retry-After` says when to try again. |

The [MCP server](../ai/mcp-server.md) has the same as tools:
`domain_claim_create`, `domain_claim_list`, `domain_claim_view`,
`domain_claim_check` and `domain_claim_cancel`.
