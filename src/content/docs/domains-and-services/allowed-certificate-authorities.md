---
title: Allowed certificate authorities
description: "The CAA record that names the certificate authorities allowed to issue certificates for your domain. What the panel publishes for you, how to allow another authority on Certificate Issuers or the Issuer Whitelist, a subdomain pointed at another service, and the switch for this server's authority."
sidebar:
  order: 4.5
---

A domain's *CAA records* name the certificate authorities (CAs) that may
issue TLS certificates for it. Every public certificate authority looks
them up before it issues, and refuses a domain whose CAA records name only
other authorities. A domain with no CAA record allows every authority.

The panel publishes one for you, in every domain whose DNS it hosts: a
record that allows the certificate authority this server orders your
[automatic certificates](certificates.md) from, e.g.

```
tambora-supply.test.  CAA  0 issue "letsencrypt.org"
```

Every other authority is then refused for your domain. A mistake at one of
them, or a forged validation there, can't produce a certificate for your
names.

## What the record covers

A CAA lookup starts at the name the certificate is for and climbs towards
the domain's own name until it finds CAA records. So the one record at
`tambora-supply.test` decides for every name under it that has no CAA
record of its own, including `shop.tambora-supply.test` and the wildcard
`*.tambora-supply.test`.

It's a generated record: **DNS Records** lists it with the other
[generated records](dns-records.md#generated-records), and it can't be
edited or deleted there. What you change instead is the list of
authorities the domain allows, below.

The panel keeps its own certificates working when you add CAA records of
your own:

- **At a subdomain.** CAA records at `shop.tambora-supply.test` end the
  climb there, so the record at the domain's own name no longer covers that
  name. The panel adds this server's authority beside yours at that name.
- **For wildcards.** An `issuewild` record of yours decides alone which
  authorities may issue wildcard certificates at its name, so the panel adds
  this server's authority as `issuewild` beside it, even beside
  `issuewild ";"`.
- **The same authority, written by you.** When one of your records already
  names this server's authority, e.g. with an `accounturi` parameter that
  binds it to one account at that authority, the panel publishes no record
  of its own for it: yours says more, and a plain one beside it would undo
  that.

## The list of allowed authorities

Two places show the same list, read from the CAA `issue` records at the
domain's own name, yours and the panel's:

- **Certificate Issuers**, a tab of the domain's DNS zone service (open the
  zone from [Services](services.md)): one domain, where you add and remove
  authorities and set the switch for this server's authority.
- **Issuer Whitelist**, a tab of **Certificates**: every domain of your
  account with the authorities it allows. Select several domains and
  **Allow a CA** adds one authority to all of them at once. To remove one,
  open the domain's list.

They are records like any other, so a CAA record you add in **DNS Records**
at the domain's own name shows up in both, one you add in either shows up
in **DNS Records**, and removing it in any of the three removes it
everywhere. A CAA record at a subdomain is listed in **DNS Records** only.

Without permission to change the domain's DNS records, both pages are
read-only. For a domain whose DNS is hosted elsewhere, the CAA records are
among the records you publish there yourself; the **Issuer Whitelist** has
nothing to change for it.

### Choosing an authority

The authorities are offered by name: the ones most often used first, then
every other one in alphabetical order. The panel writes the domain each
authority has registered for CAA, so you don't need to know that Let's
Encrypt is `letsencrypt.org` or that ZeroSSL issues as `sectigo.com`.

For an authority that isn't in the list, choose **Another CA** and type the
domain name it documents for CAA records. A value with parameters, such as
`letsencrypt.org; accounturi=…`, goes there too. The same choice is on the
CAA record form in **DNS Records**, which also offers **No CA**: `issue ";"`
allows no authority at all at its name.

:::note[Where the list comes from]
CAA identifiers from the Common CA Database
([CCADB](https://www.ccadb.org/)), used under CDLA-Permissive-2.0. The
certificate authorities of the browsers' root programs keep their CAA
domains current there themselves.
:::

## A subdomain pointed at another service

This is the case the record can break. Point `shop.tambora-supply.test` at
a store platform, a CDN or a site builder with a CNAME record, and that
service gets the certificate for `shop.tambora-supply.test` from its own
certificate authority. DNS allows no CAA record beside a CNAME, so the
lookup climbs to `tambora-supply.test`, finds only this server's authority,
and the service's authority refuses.

:::caution[The refusal comes weeks later]
A service that already has its certificate keeps serving it. The refusal
comes at its next renewal, and the service reports it, not the panel. Add
the service's authority as soon as you point a name at it.
:::

To find which authority to allow:

- the service's documentation on CAA records, if it has one; a CDN that
  orders from several authorities lists each of them, and each needs adding;
- otherwise the certificate the service serves for the name: open the name
  over HTTPS in a browser and read the certificate's issuer.

Then add it on **Certificate Issuers**. Your hosting provider can check
every name in your domains that points elsewhere and add the authorities
they find; an authority added that way carries a note saying so, and you
can remove it like any other.

Turning the switch for this server's authority off, below, is the other way
out, for a domain served by more authorities than you want to list.

## This server's authority

**Certificate Issuers** shows this server's authority first, with the
switch **Allow this server's CA** instead of **Remove**. It's on by
default. Turning it off takes the panel's record out of the domain, so a
domain with no CAA record of yours allows every authority again.

:::caution[Off, with a list of your own]
With the switch off, a list of your own that leaves this server's authority
out refuses the certificates the panel orders for the domain, and the
websites keep their current certificate only until it expires. Leave the
switch on unless every certificate for the domain comes from somewhere
else.
:::

A server whose authority has registered no CAA domain, typically a
private certificate authority, publishes no record; such an authority
doesn't check CAA either. When your hosting provider moves the server to
another authority, the panel replaces the record in every domain by itself.

## When a certificate is refused because of CAA

A refusal because of the domain's CAA records says so, on
[Hosts Certificate Status](certificates.md#hosts-certificate-status) for
an automatic certificate. Add a record that names the authority, or remove
the records that leave it out; the panel orders again on its own schedule.

A certificate you buy from a commercial authority needs that authority in
the list too: see
[Account Certificates](certificates.md#account-certificates-bring-your-own).
