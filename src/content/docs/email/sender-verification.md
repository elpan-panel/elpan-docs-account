---
title: Sender verification
description: SPF, DKIM, DMARC and MTA-STS in plain words. What the panel publishes for you, the two DKIM CNAME records, why DMARC defaults to reject, MTA-STS on by default and when it waits, and when to change a policy.
sidebar:
  order: 12
---

Anyone can put your domain in the `From:` line of an email. Three
mechanisms in DNS decide whether a receiving server *believes* it: SPF,
DKIM, and DMARC. A fourth setting beside them, [MTA-STS](#mta-sts),
protects mail *to* your domain on its way to your mail server.

:::note
In the panel you don't write these records. You choose *policies* in your
mail settings, and the panel publishes and maintains the records for
them.
:::

## The three mechanisms

| | The question it answers | Default here |
| --- | --- | --- |
| **SPF** | Which servers can send mail for this domain? | *softfail*. A receiver treats mail from a server not in the list with suspicion but doesn't refuse it. A safe default while a third-party sender can still exist. |
| **DKIM** | Did this domain really send the message, unchanged? | Active. The panel signs your outgoing mail with the server's key, through [two CNAME records](#dkim-records) in your zone that never change. The server replaces its key regularly; you don't do anything. |
| **DMARC** | What should a receiver do with mail that fails the other two? | **reject**. DMARC also makes the other checks effective, because it requires the authenticated domain to *align* with the `From:` address the reader sees. |

## Why reject is the default

Under a DMARC policy of `none` or `quarantine`, forged mail claiming to
come from you still reaches an inbox or a spam folder, and large providers
trust a domain with no firm policy less and less.

The panel controls the whole sending path: it signs your outgoing mail and
sends it from the servers SPF lists. Your legitimate mail passes
authentication, so a weaker policy gains you nothing, and reject protects
your recipients and your domain's reputation.

:::caution[Mail that another service sends for you]
A newsletter service, a CRM, or an old server can send mail as your
domain. Under a reject policy, that mail bounces unless you authorize it.

**The right fix is to authorize it**: see
[Let another service send as your domain](#let-another-service-send-as-your-domain).

**The wrong fix is to weaken DMARC.** Then anyone can forge your domain.
:::

## Let another service send as your domain

For a newsletter service, a CRM, or a shop platform that sends mail with
your address in `From:`:

1. In the service's settings, find its page for your sending domain. It
   is often called "domain authentication" or "sender authentication". It
   lists the DNS records to add.
2. Add each record on **DNS Records**, beside the ones the panel manages:
   a DKIM record as in [Add a DKIM key from a third
   party](#add-a-dkim-key-from-a-third-party), an SPF `include:` as in
   [Add an SPF record](#add-an-spf-record).
3. Press the service's own "verify" button. It can take some minutes
   before it sees the records.
4. Send yourself a message through the service and look at its headers
   ([how](tracing-a-message.md#read-the-headers-in-a-mail-client)):
   `dmarc=pass` means it's authorized.

If the service offers only one of the two, take DKIM: it is the one that
makes DMARC pass for most services, because they send with an envelope
address of their own domain, which your SPF record doesn't cover.

A service that can't sign for your domain may let you name an SMTP server
to send through instead. Give it a
[send-only address](addresses.md#send-only-address) and an app password for
it: the server then signs that mail as it signs yours.

If your domain's outgoing mail goes through a smarthost, see
[Third-party mail gateway](third-party-mail-gateway.md).

## DKIM records

While DKIM is active, your domain's zone has two **CNAME** records that
point to the server's DKIM key, e.g. for `tambora-supply.test` on the server
`srv1.kerinci-data.test`:

| Name | Target |
| --- | --- |
| `d1.k7x2q9ab._domainkey.tambora-supply.test` | `d1._domainkey.srv1.kerinci-data.test.` |
| `d2.k7x2q9ab._domainkey.tambora-supply.test` | `d2._domainkey.srv1.kerinci-data.test.` |

The **Sender Verification** tab of the Mail service shows yours. `d1` and
`d2` are the two slots of the server's key: one signs, the other holds the
previous key or the next one. The middle part is the same for every domain
on the server. A signature names one of them as its *selector*,
`d1.k7x2q9ab` or `d2.k7x2q9ab`, and the receiver follows the CNAME to the
key.

The server replaces its key every few months, and at once if a key could
have leaked. Only the server's own zone changes; the two CNAMEs stay as they
are. Every domain on the server shares the key, and nobody, you included,
can download it: the panel signs your mail, and nothing else needs it.

:::caution[DNS hosted elsewhere]
If your domain's DNS is at another provider, add the two CNAME records
there, word for word, with the trailing dot of each target where the
provider accepts one. Mail from the domain fails DKIM until both exist.

They replace the single TXT record at `<selector>._domainkey` that the
panel used to give you; delete that one once the CNAMEs are in place. You
publish the CNAMEs once: they never change, even when the key does. Remove
them if the domain stops sending mail through this server.
:::

## MTA-STS

Encryption between mail servers is optional: a sending server that can't
set up an encrypted connection, or that an attacker in the middle tells
your server doesn't offer one, delivers in plain text, and it doesn't check
that the server it talks to is really yours. With MTA-STS your domain
publishes a *policy*: deliver to me only over an encrypted connection, to
the mail server I name, with a valid certificate for that name. Sending
servers that support it, e.g. Gmail and Microsoft, follow it.

MTA-STS is on for every mail domain unless you turn it off, with the other
three settings under **Edit** on the **Sender Verification** tab.

### What the panel publishes

A policy promises that your mail server has a valid certificate, so the
panel publishes it only once the certificates for `mail.example.com` and
`mta-sts.example.com` are issued, usually a few minutes after the domain
is added. For `example.com`:

| Record | Value |
| --- | --- |
| `mta-sts.example.com` A and AAAA | This server's addresses, which serve the policy. The name comes first, so that a certificate can cover it. |
| `_mta-sts.example.com` TXT | `v=STSv1; id=20261210120000`, once the policy is published. The id changes whenever the policy does. |
| `_smtp._tls.example.com` TXT | `v=TLSRPTv1; rua=mailto:tlsrpt@bounces.<server>`, MTA-STS on or off. |

The policy itself is at `https://mta-sts.example.com/.well-known/mta-sts.txt`:

```
version: STSv1
mode: enforce
mx: mail.example.com
max_age: 604800
```

The `_smtp._tls` record asks sending servers for a daily report on their
encrypted connections to your domain (TLS reporting). The reports go to
your provider, not to you: if a sender tells you it can't deliver to you
over a verified connection, your provider can see what that sender
reported.

:::note[A certificate that lapses]
The panel renews the certificates itself. If one lapses anyway, a sender
that follows the policy doesn't fall back to an unverified connection: it
keeps your mail and retries until the certificate is fixed.
:::

### When it isn't enforced

While what your domain publishes differs from the setting, a note under
**MTA-STS** on the **Sender Verification** tab says why. Two of the
reasons need you:

- A certificate the policy waits for that isn't issued after a while:
  [Hosts Certificate Status](../domains-and-services/certificates.md#hosts-certificate-status)
  shows why.
- A [dynamic host](../domains-and-services/dynamic-hosts.md) on
  `mta-sts.example.com`, from which senders would fetch the policy
  instead of from this server: remove it, and the panel enforces the
  policy. The panel doesn't let you create one there while the domain has
  a Mail service.

A domain whose mail goes to an
[incoming mail gateway](third-party-mail-gateway.md), or whose DNS the
panel doesn't write, can't have a policy from this server.

### Turning it off

A sending server keeps its copy of your policy for up to a week (its
`max_age`), so withdrawing a published policy at once would leave senders
enforcing a copy with nothing to replace it. Instead, **Off** publishes
`mode: none` with a new id, which tells them there is no policy any more,
and keeps it, with its records and the `mta-sts` name, for as long as
MTA-STS stays off. A sender that looks your TXT record up again sees the
change soon after; one that waits for its copy to expire, within a week.
The same happens when an incoming mail gateway takes over a domain that
published a policy. Turning MTA-STS on again enforces the policy again.

### The mta-sts name

`mta-sts.example.com` is a name of its own, with its own certificate:
**Hosts Certificate Status** lists it as "MTA-STS policy of example.com".
A certificate you bring for `example.com` doesn't need to name it (see
[Which certificate a name gets](../domains-and-services/certificates.md#which-certificate-a-name-gets)).

:::note[A website on mta-sts.example.com]
The policy is served from every website, so a website of your own on
`mta-sts.example.com` serves it too. Keep a certificate there that covers
the name: a sender fetches the policy over HTTPS.
:::

From the API and MCP (`PATCH /api/v1/mail-services/{id}`, the MCP tool
`mail-service_edit`), the setting is `mtaStsMode`, `enforce` (on) or
`off`. Reading the service also gives, read-only, `mtaStsServedMode`
(`off`, `enforce` or `none`) and `mtaStsStatus`, the same status in one
line.

## Add an SPF record

The service that sends mail for you tells you what to authorize: usually
an `include:` pointing at their own record, or an `ip4:` or `ip6:`
address, an `a:` or `mx:` reference, or a bare `a` or `mx`. SPF calls
these *mechanisms*, and they all go in the same place.

Publish them as a TXT record on the
[DNS Records](../domains-and-services/dns-records.md) page: choose the
zone, press **Add DNS Record**, select **TXT**, and give it a **Value**,
a complete SPF record listing only what you add:

```
v=spf1 include:spf.example.net ~all
```

```
v=spf1 ip4:192.0.2.25 ip6:2001:db8::25 ~all
```

**Name** decides which sending domain the authorization applies to:

- Leave it empty for the domain itself.
- Type the subdomain, e.g. `newsletter`, when only the mail from
  `newsletter.example.com` comes from that sender.

:::caution[A subdomain doesn't inherit SPF]
A receiver checks SPF against the exact domain in the envelope sender. A
record on the parent doesn't cover a subdomain, and a record on a
subdomain doesn't cover the parent. Where a subdomain sends no mail of its
own, publish an explicit `v=spf1 -all` on it.
:::

:::tip[Don't repeat what the panel already lists]
When the name already has a generated record, the panel merges your custom
SPF record into one published record. Your mechanisms join the managed
ones; they don't replace them.

Where several senders share one name, list them in one record or add one
record per sender. The merged result is the same.
:::

Once the record is live, the **SPF Check** action on its row analyzes
what is really published for that name, merged result included.
[How the panel publishes your SPF record](spf-record-publication.md)
covers each step between your record and the published one.

:::danger[The limit of ten lookups]
SPF allows at most ten DNS lookups per evaluation. `include:`, `a`, and
`mx` each use at least one; `ip4:` and `ip6:` use none.

A name that collects senders can pass the limit silently and then fail
everywhere. Above the limit, the panel resolves the senders for you and
publishes their addresses (see
[How the panel publishes your SPF record](spf-record-publication.md)), but
removing entries you no longer use is still better.
:::

## Add a DKIM key from a third party

DKIM publishes a key under a *selector*, at
`<selector>._domainkey.<domain>`. The sender tells you the selector and
the public key value.

| What they give you | What to add |
| --- | --- |
| A key value, usually starting with `v=DKIM1; k=rsa; p=…` | A **TXT** record with **Name** `<selector>._domainkey` and the key as **Value**. |
| A CNAME to a name they host | A **CNAME** record instead, with their target in **Target**. |

In both cases:

- Keep the selector exactly as they give it; their signatures point at
  it.
- Put the subdomain at the end when the key belongs to one:
  `<selector>._domainkey.newsletter`.
- Drop their domain if their instructions include it. **Name** is
  relative to the zone.

:::note[Two keys never conflict]
A selector keeps a third-party key separate from every other, including
the panel's, so there's nothing to coordinate: the panel's two CNAMEs stay
under their selectors, and yours sits beside them.

DKIM only has to match the signature on each message, so a second key
never affects the mail you send through the server.
:::

:::tip[Fill in the Note field]
Write the sender's name there when you create the record. A DKIM value in
particular is unreadable a year later.

Both record types can take some time to propagate. A sender usually offers
a "verify" button that confirms they can see the record.
:::

## What this means in daily use

- SPF, DKIM, and DMARC are in place before a new mail domain sends its first
  message. A receiver can still be careful with a domain it doesn't know: see
  [When your mail goes to spam](when-your-mail-goes-to-spam.md).
- If a receiver reports "authentication failed", look at the
  [Email Traffic Log](email-traffic-log.md): each delivery record shows
  its SPF, DKIM, and DMARC results per hop.
- Mail that reaches you *through* a forwarder, e.g. a mailing list or an
  alumni address, can fail these same checks though the sender did nothing
  wrong. See [Trusted forwarders](trusted-forwarders.md).
- A generated TXT record can't be edited by hand; to change it, change the
  policy. See
  [DNS is managed for you](../getting-started/dns-is-managed-for-you.md).
