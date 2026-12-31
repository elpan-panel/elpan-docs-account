---
title: Manage domain users
description: How you control the way your domain users sign in. Passwords, two-factor authentication, passkeys, app passwords, sessions, and lockdown.
sidebar:
  order: 2
---

Each mailbox belongs to a domain user with their own sign-in, separate from
your panel account. [Domain users](index.md) explains the model.

You never handle a user's credentials. You control two things:

- the **policy**: which authentication methods you accept
- the **oversight and emergency controls**, which this page covers

All of it is on the user's page under **Addresses**: the policy and the
resets on the **Authentication** tab, and the user's credentials, sessions,
and logs each on a tab of their own.

## The authentication policy

Two settings decide which credentials you accept:

| Setting | Controls |
| --- | --- |
| **Traditional password authentication** | The mail and file protocols. |
| **Modern (browser-based) authentication** | Webmail, the [sign-in portal](the-sign-in-portal.md), and every application that uses the [identity provider](../identity-provider/index.md). |

Both are on the **Authentication** tab and default to **Use default
policy**, the value for the whole domain.

- [Authentication policy](authentication-policy.md): what each setting
  accepts, which paths stay open, and which position to choose.
- [Policy tiering](policy-tiering.md): how the domain default and the
  per-user override combine.

## What you can see and revoke

The **Authentication** tab shows when the password was last set, and
whether it is **System generated** or **Set by user**, and whether the
**Authenticator App** is **Set**. Three tabs list the rest, with
descriptions and creation dates, never the secrets:

- **Passkeys**
- **App Passwords**
- **Push Verification**: the user's
  [devices](the-sign-in-portal.md#devices), the phones and computers that
  approve their sign-ins, alert them to sign-ins, or both. The tab shows
  which of the two each device does.

You can delete any passkey, app password, or device; passkeys and app
passwords also all at once. To create an app password for the user, use
the [account API](../integrations/api.md) or the
[MCP server](../ai/mcp-server.md) (`app-password_create`), which return its
value once; the user can make their own on their sign-in portal.

**Sessions** lists the user's live browser sign-ins with the application,
start time, last activity, and expiry. **Sign Out** ends one of them.
**Sign Out All** ends them all, and signs the user out of the sign-in
portal in every browser: use it when a computer or phone is lost.

**Connected Apps** lists the applications connected to the user through
the identity provider, the AI apps connected to the mailbox included: those
the user authorized, and those connected while you were signed in as the
user, which the page marks. The user's own list in the sign-in portal has
only the first kind. **Revoke** removes the authorization and signs the
application out.

Your users manage the same objects themselves in the
[sign-in portal](the-sign-in-portal.md).

## Open the portal as the user

**Sign in as**, among the user's actions, opens their sign-in portal as if
you had signed in as them, without their password. From there you reach their
webmail and settings, e.g. to help with a problem you can't see from your
side. The logs on the user's page record what you do there.

## Reset credentials

There are two reset actions, separate by design:

| Action | Use it for | What it does |
| --- | --- | --- |
| **Reset credentials** | A lost or compromised password. | The current password stops working immediately and all sessions are signed out. You get a single-use setup link, valid for 7 days, to hand to the user as when you [invite them](../getting-started/invite-a-domain-user.md). The user has no password until they complete it. |
| **Reset Authenticator App** | A lost authenticator device, with the backup codes lost too. | Removes the authenticator app and the backup codes, and the user's devices stop approving sign-ins, so the user can set up a new app. The password and passkeys stay. |

Before you reset the authenticator app, look at **Backup codes left** on the
user's **Authentication** tab. If it isn't 0, the user may only have
forgotten that they saved codes: one of them signs in without a reset. You
see the number, never the codes.

## Lockdown

**Lock Down Domain User** is your response to a compromised domain user. One
confirmation applies the measures you select.

**Selected by default:**

- reset the credentials, and block the old password from reuse
- remove all app passwords and passkeys
- remove all [devices](the-sign-in-portal.md#devices), so an attacker's
  device can't approve the next sign-in
- empty the user's outgoing mail queue

:::note[Why the queue matters]
An attacker usually compromises a domain user *to send mail*, and the queue
is where that mail waits.
:::

**Optional measures** make the policy permanently stricter: require
two-factor authentication, limit traditional authentication to app
passwords, or force passwordless sign-in.

You can also **remove the backup codes**. Anyone with the password can make
a new set, so if an attacker had the password, remove them. The user keeps
the authenticator app, and the portal asks them to make new codes after they
sign in. This isn't selected by default, because for a user who lost the
authenticator app, the backup codes are the only way in.

:::tip[Also remove the Sieve script]
A hidden rule that forwards or deletes mail survives a password change,
which makes it a common way for an attacker to keep access. The lockdown
screen can remove the user's [Sieve script](../email/sieve-filtering.md)
for you.
:::

If you reset the credentials, the confirmation page shows a new setup link
with the list of measures applied; recovery is the normal invitation flow.
Each lockdown is recorded, and the user's page shows the count and history.

If the user's outgoing mail is held for review, a lockdown is also how you
end the quarantine. See
[Outgoing Quarantine](../email/outgoing-quarantine.md).

Sending-rate limits are usually how you learn about a compromise in the
first place. [Quotas and limits](../getting-started/quotas-and-limits.md)
covers them.

## Access control after sign-in

The **Email Access Policy** section is independent of authentication. It
can:

- turn off a whole protocol for one domain user: IMAP, POP3, SMTP
  submission, Sieve, DAV, or MCP, the AI apps they connect
- limit connections to a list of networks you accept

See [Addresses](../email/addresses.md).

The **Group Membership** section on the same page is the other half. A
user's [groups](groups.md) decide:

- which shared addresses they receive mail for
- which addresses they can send as
- which restricted pages they can open, where you use groups that way

:::caution[When somebody leaves, also remove their memberships]
[When somebody leaves](when-somebody-leaves.md) has all the steps.
A group rule keeps accepting an open browser session for a few minutes
after the change, so changing the credentials alone isn't enough.
:::

To investigate rather than restrict, use the
[Access Log and Traffic Log](../email/email-traffic-log.md) tabs: who
connected from where, and what mail actually moved.

### The auth log

The **Auth Log** tab shows the user's browser sign-ins, failed sign-ins,
and credential changes. **Domain User Auth Log**, in the menu, shows the same
rows for every user of your account. Rows are kept for 90 days.

Two kinds of failed sign-in mean the person typed the correct password:

| Row | What it tells you |
| --- | --- |
| A failure at the second step, e.g. **right password, wrong code** | The second step stopped the sign-in. Tell the user to change the password. |
| **right password, but the policy is passwordless** | The user's [authentication policy](authentication-policy.md) doesn't accept a password in the browser. Usually the user typed the password instead of using the passkey. If they didn't, tell them to change the password. A mail client can still use it if your policy allows. |

An incorrect password under a passwordless policy shows as
**wrong password**, as under any other policy.
