---
title: TLS Certificates
description: The TLS (SSL) certificates behind HTTPS are automatic. How the panel issues and renews them, what a browser warning means, and how to bring your own certificate, from key generation and CSR to installation, activation, and download.
sidebar:
  order: 4
---

The **TLS certificates**, also called SSL certificates, that secure your
domains over HTTPS; a browser checks them before it shows the padlock. Not
the sign-in keys or signing keys the panel uses elsewhere.

You don't set up TLS certificates in the panel. Every domain is served over TLS
from the moment it exists, and real, publicly trusted certificates arrive
and renew on their own.

The **Certificates** pages cover the three cases beyond that default:

- checking **what the server currently serves**
- **requesting a certificate** for a name the automatic lifecycle doesn't
  cover
- **bringing your own certificate** from a specific authority

## The automatic lifecycle

1. **A certificate the panel already holds, or a placeholder.** A new
   domain first gets a certificate your account already holds, if one
   covers the name; it's trusted immediately, with no certificate authority
   involved. Otherwise the domain gets a self-signed placeholder: HTTPS
   works from the start, but the placeholder isn't *trusted*, so a browser
   warns a visitor who arrives this early.
2. **A real certificate, automatically.** In the background, the panel
   requests one from a public certificate authority over the ACME protocol,
   the same mechanism as Let's Encrypt. The authority has to verify that
   the domain is yours, so it can only issue once one of these is true:
   your registrar names this panel's name servers for the domain, or the
   name itself points to this server. The panel looks every hour, for as
   long as it takes, so you can point a domain here months later.
3. **Renewal, always.** A certificate renews automatically, well before it
   expires. There's nothing to remember each year.

Where possible, the server serves a domain with an RSA and an ECC
certificate together, and each client negotiates what it supports.

### One certificate for a domain and its subdomains

An automatic request asks for the domain and its wildcard together, e.g.
`example.com` and `*.example.com`, not for one name. The panel goes up one
label and stops at the top of the zone it holds.

Two things follow, both step 1 above:

- A new subdomain of a covered domain is trusted **immediately**. The
  certificate covering it already exists, so no authority is asked and
  there's no wait.
- Every host under one domain shares one certificate, and one renewal
  keeps them all current.

:::note[Your provider decides how wide a request is]
The pair above is the default; your hosting provider can set a host to ask
for its exact name only. Then each name asks for its own certificate:
`example.com`, and `www.example.com` for a website that
[also serves www](services.md#subdomains), each separately.
**Hosts Certificate Status** shows the names each certificate covers.
:::

### Which certificate a name gets

Each name the server answers for over HTTPS has its own certificate, chosen
from the certificates your account holds that cover it. That includes the
names a service needs beside its own: `www.example.com` for a website that
[also serves www](services.md#subdomains), `mta-sts.example.com`, where
sending servers fetch your [MTA-STS policy](../email/sender-verification.md#mta-sts),
and `autoconfig.example.com` and `autodiscover.example.com`, where mail
apps and Outlook fetch
[their settings](../domain-users/mail-clients-and-webmail.md#automatic-configuration).
So `example.com`, `www.example.com`, `mta-sts.example.com`,
`autoconfig.example.com` and `autodiscover.example.com` each choose for
themselves, in this order:

1. a higher validation level: extended (EV), then organization (OV), then
   domain (DV)
2. your account's own certificate before the server's
3. the longest remaining validity

A certificate you [bring yourself](#account-certificates-bring-your-own) for
`example.com` and `www.example.com` therefore serves those two names, and it
doesn't need to name `mta-sts.example.com`, `autoconfig.example.com` or
`autodiscover.example.com`: those names keep the automatic certificate that
covers them.

## Hosts Certificate Status

The certificates serving traffic right now, per domain, with issuer,
covered domains, and expiry. Use it to answer "is this domain still
on its self-signed placeholder?" It also shows an error status if an issue
attempt failed.

A name a service needs beside its own is listed too, with what it is, e.g.
`mta-sts.example.com` as "MTA-STS policy of example.com",
`autoconfig.example.com` as "Mail client configuration of example.com",
`autodiscover.example.com` as "Outlook configuration of example.com" and
`www.example.com` as "www of example.com". The certificate-host API and MCP
tools give the same as `servedAs`.

There's no renew button; the panel schedules every renewal itself.

| What you see | What it means |
| --- | --- |
| A browser warning on a very new domain, or one you just pointed here | Normal. The placeholder is still in use. It corrects itself once DNS is right, usually within minutes, at the latest after about an hour. |
| A warning that persists | Almost always DNS. The domain's page in **Hosts Certificate Status** says what it waits for. If your DNS is elsewhere, check **every** address of the name, IPv6 too: one that still leads to an old server holds the certificate back. |
| A refusal that names CAA | The domain's CAA records leave out the authority this server orders from. See [Allowed certificate authorities](allowed-certificate-authorities.md#this-servers-authority). |

:::caution[Don't force a repeat]
Certificate authorities apply strict rate limits, and too many requests can
block a domain for days. After you correct DNS, wait: the panel notices by
itself.
:::

## Request a Certificate

Automatic issue applies to every domain in your account, whatever it
serves: a website, a mail host such as `mail.example.com`, or a domain with
nothing on it yet. The lifecycle above starts the moment the domain is
created. Request a certificate yourself for a name the panel doesn't order
on its own, e.g. a name in a DNS zone you host here that isn't a domain in
your account, or for a set of names you want on one certificate of your
choosing.

**Request a Certificate** covers both. Enter the names, one per line, and
select **Request certificate**. All of them go into one certificate.

The names you type are a specification: the panel asks for exactly those,
and never widens the set the way an automatic request does.

Each name must be in your account: the panel proves control of a name to
the authority, so it can only ask for names it serves or holds the DNS zone
for. If a name isn't yours, or nothing in the panel can answer for it, the
page says which before it sends the request.

A wildcard is accepted only if the panel holds the domain's DNS zone and
publishes it itself, which it doesn't on the **Manual update** backend,
because the authority verifies a wildcard through a DNS record that the
panel has to write there. It adds the record itself, as a
[temporary record](dns-records.md#temporary-records), and removes it once
the authority has read it.

The request is queued. The new certificate appears on **Account
Certificates** when the authority issues it, usually within a minute, and
serves the related domains immediately.

### A service this server doesn't host

The name doesn't have to point at this server. If the panel holds a name's
DNS zone, it can prove control of it to the authority wherever the service
itself runs: a device on your network, a mail server of your own, or a
machine at another provider.

Request the certificate here, then get it from **Account Certificates** and
install it on that machine yourself. [Downloads](#downloads) lists the
formats.

:::danger[The panel doesn't renew a certificate from this page]
Automatic renewal starts from a website this server hosts. Nothing renews a
certificate you request here, including a wildcard you type yourself.

Each website you name keeps its own automatic certificate, so those domains
stay secure, but the certificate from this page expires on its date. Check
it on **Account Certificates** and request again before then. If a domain
here uses it, your [System Mailbox](../email/system-mailbox.md) gets a
reminder 30 days before that date and another 7 days before; for one you
installed on another machine, nothing reminds you.

A wildcard the *automatic* lifecycle asks for is different: the panel does
renew that one. See
[One certificate for a domain and its subdomains](#one-certificate-for-a-domain-and-its-subdomains).
:::

:::caution[The rate limits apply here too]
A certificate authority limits how many certificates a domain can get per
week, and how often it issues the same set of names; past a limit, it
refuses that domain for some days. That also stops the automatic renewals
of the domain's other certificates, so a limit you reach by hand can affect
your websites.

The panel therefore limits how often you can use this page. Put all the
names you want in one request, and don't resend it while you wait.
:::

## Account Certificates: bring your own

Automatic issue covers almost every case. Install your own certificate only
when something external calls for it: an organization-validated
certificate, one from a corporate CA, or one you share with infrastructure
outside the panel.

**Account Certificates** manages the whole lifecycle in four stages:

1. **Key.** Generate a private key in the panel (RSA 2048, 3072, or 4096;
   ECC P-384), or upload an existing RSA or P-384 key in PEM format. A
   key generated here never has to leave the server.
2. **CSR.** Enter the domains the certificate must cover (a wildcard is
   fine) and, if you want, the organization fields. The panel builds the
   certificate signing request for you to send to your authority. It also
   lists the authorities each of the domains
   [allows](allowed-certificate-authorities.md): a commercial authority
   refuses a domain whose CAA records leave it out, so allow yours before
   you send the request.
3. **Install.** Paste or upload the signed certificate in PEM format, with
   its chain; a combined "fullchain" file works. The panel verifies that it
   matches the stored private key and reads the covered domains from the
   certificate itself.
4. **Activate.** An installed certificate is *parked* and serves no
   traffic. **Activate** puts it into service for its domains, in place of
   the automatic certificate; **Deactivate** parks it again.

:::note[Why install and activate are separate]
The gap lets you prepare a certificate before a planned switch.
:::

:::caution[Two consequences of your own certificate]
- After installation, the domains and the organization fields are locked.
  A changed certificate is a new certificate.
- An active certificate takes precedence over automatic issue for its
  domains, expiry included. That becomes your responsibility.
:::

Deleting an active certificate is safe: its domains return to automatic
issue immediately and HTTPS never stops, though the domain may use the
placeholder until the automatic certificate arrives.

## Downloads

You can export everything for use elsewhere:

- the private key, as PEM or as PKCS#8 with a password
- the CSR
- the certificate as a leaf, a chain, or a fullchain PEM
- a PKCS#7 bundle
- a PKCS#12 bundle with a password, which Windows and Java keystores
  import. For Windows Server 2016 and older, and Windows 10 before version
  1709, select **Legacy encryption (Triple DES)**: those versions can't
  import the default AES-256 bundle and report the password as incorrect.

:::danger
Whoever holds the private key can impersonate the domain. Give a downloaded
key the same care.
:::
