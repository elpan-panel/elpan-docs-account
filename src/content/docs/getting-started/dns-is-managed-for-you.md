---
title: DNS is managed for you
description: The panel generates most of your DNS records from your services. Which records are yours, which ones the panel manages, and where to change a generated record.
sidebar:
  order: 4
---

Open **DNS Records** and you'll find a zone full of records you never wrote.
That's by design: in the panel, DNS is mostly an *output* of your configuration,
not something you maintain by hand.

## Generated records

Each service publishes the records it needs:

| Source | Publishes |
| --- | --- |
| The zone itself | **NS** and **SOA**, and a **CAA** record naming the certificate authority this server orders from ([Allowed certificate authorities](../domains-and-services/allowed-certificate-authorities.md)). |
| A **Website** service | The addresses that point its domain to this server, and its `www` or wildcard name when it [serves one](../domains-and-services/services.md#subdomains). |
| A **Mail** service | **MX**, **SPF**, **DKIM**, and **DMARC**, plus what mail apps use to set themselves up: the `autoconfig` and `autodiscover` names with this server's addresses, and the autodiscovery records (`_submission`, `_imaps`, `_autodiscover`, calendar and contacts discovery). Also `_smtp._tls` and the `mta-sts` name for [MTA-STS](../email/sender-verification.md#what-the-panel-publishes), and `_mta-sts` once the domain's certificates are in place. |

The records follow your settings. Change your DMARC policy and the records
change too, along with the zone serial so other resolvers pick it up. The
DKIM records are two CNAMEs that point to the server's key, so they stay
the same when the server replaces its key (see
[DKIM records](../email/sender-verification.md#dkim-records)).

Generated records can't be edited or deleted. If one looks wrong, change the
setting it comes from, e.g. the DMARC policy in the Mail service's
authentication settings. Each generated record names the service it belongs
to.

## Your records

Your own records live alongside the generated ones. Add a verification TXT
record, a record for an external service, or a CNAME to another provider
under **DNS Records**. The panel never touches them.

## DNSSEC

Your zones are signed with DNSSEC by default, so resolvers can verify that
answers for your domain aren't forged.

The protection takes effect only when you add the **DS record** at your
domain's registrar. This step is optional: without it, your website and mail
work as usual. You'll find it, with any other
record the parent zone needs, on the zone's **Delegation** tab. See
[DNS Records](../domains-and-services/dns-records.md#delegation).

:::danger[Get the DS record right]
- **No DS record at the registrar:** DNSSEC protects nothing, and nothing
  tells you so. Your domain still resolves.
- **A wrong DS record:** your domain stops resolving for every resolver that
  validates DNSSEC.
:::

## If your DNS is hosted elsewhere

All of the above assumes this server is authoritative for your domain, i.e.
your registrar's NS records point here.

If you keep DNS at another provider, the panel still shows what the records
should be, but you copy them by hand and keep them current when a setting
changes. The two DKIM CNAMEs are copied once: the key behind them changes in
the server's own zone. Unless you have a strong reason, hosting the zone here
is far less work.

Not every server can host zones. If your zone's **Backend** card says **Manual
update** and **Built-in** isn't among the choices under **Change**, yours
can't. To have the records follow your settings anyway, [publish the zone at a
DNS
provider](../domains-and-services/dns-records.md#publish-the-zone-at-another-dns-provider)
the panel can write to.

A domain you [added yourself](../domains-and-services/add-a-domain.md) with
the TXT record proof starts out this way: its DNS is still at the old host
until you change its name servers at the registrar.
