---
title: Policy tiering
description: How a domain-wide default and a per-user override combine into the value that actually applies, and what changes when you mark a policy as enforced.
sidebar:
  order: 4
---

A mail policy flows through a five-layer hierarchy from the top down:

```text
Server → Hosting provider → Account → Mail domain → Mailbox
```

Every layer above **Mailbox** can carry a **default** value and an **Enforced** switch:

- **Server / Hosting provider** defaults and requirements set by your hosting provider (or server administrator).
- **Account** defaults you set once under **Email & Identity → Mail Policies** for all of your mail domains.
- **Mail domain** defaults on a domain's **Mail** service.
- **Mailbox** overrides on an individual domain user.

The value that actually applies is the *effective* value, calculated top-down across all five layers. When no layer enforces the policy, the most specific layer that sets a value wins, falling back to the built-in default.

What enforcing does depends on the policy:

- **The four [authentication policies](authentication-policy.md)** (traditional password, modern browser authentication, trusted devices, approval on another device) are enforced **as a minimum**. A lower layer can be stricter, never weaker.
- **Every other policy** is enforced **exactly**. The value of the highest layer that enforces it replaces every value below.

:::note[The same layers for every policy]
All 16 mail policies flow through these layers:

- the [authentication policy](authentication-policy.md) (traditional password, modern browser authentication, trusted devices, device approval)
- the Email Access Policy (IMAP, POP3, SMTP submission, Sieve, DAV, MCP)
- allowed IP addresses, spam score threshold, mailbox quota, dual-delivery relay copy, mail retention ("Delete mail older than"), and submission rate limit
:::

## Where each tier is

| Tier | Where | Enforced switch |
| --- | --- | --- |
| **Hosting provider / Server** | Managed by your hosting provider. Policies enforced here show an **Enforced by Hosting provider** (or **Enforced by Server**) badge and cannot be overridden; an authentication policy shows **Minimum set by Hosting provider** (or **Server**) and can only be made stricter. | Yes. |
| **Your whole account** | Open **Email & Identity → Mail Policies** (`/email/policy`). Applies to every mail domain in your account. | Yes, one per policy. |
| **One mail domain** | The Mail service page: open **Services**, select the zone, then the domain's **Mail** service. See [Email policies](../email/email-policies.md). | Yes, one per policy. |
| **One mailbox** | The domain user's page under **Addresses**: the **Authentication** and **Email** tabs. | No. A mailbox enforces nothing. |

## Explicit overrides for quota and retention

When a higher layer sets a non-enforced default for **Mailbox Quota** or **Delete mail older than**, leaving a lower layer empty inherits that default. To explicitly opt out:

- Enter `unlimited` in **Mailbox Quota** to allow unlimited storage on that account, domain, or mailbox.
- Enter `never` in **Delete mail older than** to keep mail indefinitely on that account, domain, or mailbox.

## How the effective value is calculated

Each tier stores its value separately, and either tier can have none; that's
what **Use default policy** means on a form. The calculation starts at the
top. For a policy that is enforced exactly:

```mermaid
flowchart TB
    start(["Which value applies to this user?"])
    enforced{"Is the domain policy<br/>marked Enforced?"}
    domainValue["Use the domain value"]
    userSet{"Has the user set<br/>their own value?"}
    userValue["Use the user's value"]
    domainSet{"Has the domain<br/>set a value?"}
    builtin["Use the built-in default"]
    start --> enforced
    enforced -- "yes" --> domainValue
    enforced -- "no" --> userSet
    userSet -- "yes" --> userValue
    userSet -- "no" --> domainSet
    domainSet -- "yes" --> domainValue
    domainSet -- "no" --> builtin
```

For an authentication policy, the user's value comes first, and the minimum is
applied to it:

```mermaid
flowchart TB
    start(["Which value applies to this user?"])
    own["Take the user's value,<br/>or the one they inherit"]
    minimum{"Is it weaker than<br/>an enforced minimum?"}
    useMinimum["Use the minimum"]
    useOwn["Use that value"]
    start --> own
    own --> minimum
    minimum -- "yes" --> useMinimum
    minimum -- "no, or nothing is enforced" --> useOwn
```

Several layers can each set a minimum. The strictest one applies.

:::caution[A domain default with no value doesn't mean "off"]
If neither tier has a value, the built-in default applies: the main password
is accepted for both authentication settings; IMAP, POP3, submission, DAV,
and MCP are on; Sieve is off; the spam threshold is 6.0; there is no IP
restriction.
:::

:::caution[Enforcement doesn't delete the user's value]
An override that enforcement replaces, or that is weaker than a minimum, stays
stored and does nothing. Turn enforcement off again and it takes effect again.
So enforcement is reversible, but turning it off can bring back a setting a
user chose long ago.
:::

:::caution[Outside the authentication policies, enforcement replaces]
The enforced value is used exactly as it is, even where a user chose something
stricter. Enforce **POP3** as on, for a domain where a careful user turned it
off, and POP3 works for that user again.
:::

## When to enforce

| Leave it unenforced when | Enforce it when |
| --- | --- |
| The value is a good starting point and you accept that an individual changes it. It applies to every user who chose nothing else; a user who needs something different sets it themselves. | The value is a requirement for the whole domain, not a suggestion, e.g. "no mail access with a plain password on this domain, ever". |

:::tip[Enforce the least you accept from anybody]
Some of your users want a passwordless browser sign-in and others aren't
ready for it. Enforce **Allow password with 2FA** on the domain, and set
**Passwordless** on the users who are ready. Nobody gets into
the browser sign-in with a password alone, and nobody is held back at the middle setting.
:::

The weakest value sets no minimum. Enforcing **Allow password**, or a trusted
devices policy that is on, leaves every lower layer free, the same as not
enforcing it.

## Read the effective value

A domain user's page shows each policy with the value that applies to that
user, and a marker says which tier it comes from:

| Marker | Meaning |
| --- | --- |
| **(inherited)** | The user set no value. What you see comes from the domain default or the built-in default. |
| An **Enforced by …** badge | That layer locked this policy. The user's own setting, if any, has no effect. |
| A **Minimum set by …** badge | An authentication policy is at the least that layer accepts. The user's form offers the stricter values. |
| No marker | The user's override, in effect. |

## A change takes effect at the next sign-in

The value is calculated when a credential is checked, so a policy change
reaches every new sign-in immediately, including the next IMAP connection
and the next browser sign-in.

:::caution[A change doesn't reach an existing session]
A browser session that is already authenticated keeps working, and an
OpenID Connect application that already signed the user in keeps the claims
it received then.

When a policy change is your answer to a compromise rather than ordinary
maintenance, also revoke the user's sessions, or use **Lock Down Domain User**,
which does both in one step. See
[Manage domain users](managing-domain-users.md).
:::
