---
title: The sign-in portal
description: Your domain users' own site. What they do there without you, what your settings change on it, the welcome flow, and how to put your brand on it.
sidebar:
  order: 5
---

Your domain users never see the control panel. They see the **sign-in
portal**, a site on the domain of your [identity
provider](../identity-provider/index.md), by default
`https://accounts.<domain>/`, e.g. `https://accounts.example.com/`, where
they sign in, manage how they sign in, and reach webmail.

The portal has [docs of its own](docset:user/), written for your users.
Send your users there; this page is the portal from your side.

## Where to send a user

| A user asks about | Send them to |
| --- | --- |
| Their setup link or PIN | [Use your setup link](docset:user/getting-started/use-your-setup-link/) |
| Signing in, and the second step | [Sign in](docset:user/getting-started/sign-in/) |
| Mail on a phone or computer | [Set up a mail app](docset:user/email/set-up-a-mail-app/) |
| A password for one mail app | [App passwords](docset:user/email/app-passwords/) |
| Passkeys and security keys | [Passkeys](docset:user/sign-in-and-security/passkeys/) |
| Changing or removing their password | [Your password, or none](docset:user/sign-in-and-security/password/) |
| The authenticator app | [Authenticator app](docset:user/sign-in-and-security/authenticator-app/) |
| Backup codes | [Backup codes](docset:user/sign-in-and-security/backup-codes/) |
| Approving a sign-in on their phone, sign-in alerts | [Push verification](docset:user/sign-in-and-security/push-verification/) |
| A lost phone or computer | [Sessions and trusted devices](docset:user/sign-in-and-security/sessions-and-trusted-devices/) |
| Being unable to sign in | [When you can't sign in](docset:user/sign-in-and-security/cant-sign-in/) |
| A sign-in or a change they don't recognise | [Account activity](docset:user/profile/account-activity/) |
| Mail they sent that isn't delivered | [When your outgoing mail is held](docset:user/email/outgoing-mail-held/) |

## What your users do without you

The portal's home page starts with the user's mail: **Open Webmail**, with
the number of unread messages, **Set Up a Mail App**, and the mailbox's
**Storage** against its quota. Under it:

- **Recent Activity**: the last 30 days of sign-ins, security changes, the
  networks mail apps reached the mailbox from, and the mail sent. Each row
  opens the whole list: **Account Activity** (90 days), **Mail App Access**
  (180 days), and **Mail History** (100 days).
- **Security & Sign-In**: passkeys, the password, app passwords, the
  authenticator app, backup codes, devices, and the browsers trusted to skip
  the second step. **Active Sessions** and **Connected Apps** are the lists
  you see on the user's page, from the user's side.
- **Personal Info**: name, language, and time zone. They and the picture
  at the top of the page lead to **Profile & Preferences**, which also
  holds the optional profile details an application receives when it asks
  for the profile.

A line under the user's name tells them the most useful thing to do about
their sign-in, e.g. change a leaked password or set up the second step your
policy requires. While their outgoing mail is
[held for review](../email/outgoing-quarantine.md), a notice there opens a
page that tells them to contact you.

You can set or remove a user's **Profile picture** when you edit the user.

:::note[What you do as the user isn't in their activity]
The portal's activity pages leave out everything done in a session you
opened with **Sign in as**, and say so when you open them that way. The
logs on the user's page in your panel have those rows too.
:::

## What your settings change

The portal shows each user only what your settings let them use, so two
users can see different pages.

| Your setting | In the portal |
| --- | --- |
| **Allow password with 2FA** | A password sign-in with no second step stops at **A Second Step Is Necessary** until the user sets up an authenticator app or a passkey. A user who has a passkey and no app is asked for the passkey after the password, and can add an app only after it. |
| **Passwordless (using any Passkeys)** | A typed password is refused, correct or not, with "This account does not sign in with a password. Use your passkey." The [auth log](managing-domain-users.md#the-auth-log) records which it was. |
| **Passwordless (certified security key only)** | Only a [certified security key](authentication-policy.md#certified-security-keys) signs in. The user's other passkeys show **This passkey cannot sign you in**. |
| **Disallow password, allow app passwords** | **Set Up a Mail App** names an app password as the only password a mail app takes. |
| **Trusted devices** off | No **Trust this device for 30 days** at the second step. |
| **Approval on another device** off | Devices only send sign-in alerts. |
| **Notifications to Devices (Web Push)** off, on the identity provider's **Authentication** tab | No devices at all: the devices page says "This site does not send notifications to your devices." |
| **Sign-in Help**, on the same tab | What **Can't sign in?** offers. See [When a domain user cannot sign in](when-a-user-cannot-sign-in.md#choose-what-the-page-shows). |
| **AI apps can read mailboxes**, on the mail server | **AI Applications (MCP)** on **Set Up a Mail App**. See [Connect a mailbox to an AI app](../ai/connect-a-mailbox.md). |

The first six are the [authentication policy](authentication-policy.md),
set on the domain and on each user.

## The welcome flow

A new user, or one whose credentials you reset, sets up their sign-in with
a **setup link**. There is no open registration, and no reset link by
email.

- The link works once and expires after 7 days. A new link cancels the
  previous one.
- It comes with an 8-digit **PIN**, which the user types with their email
  address on the portal's claim page, for when a full link is hard to send.
- Once opened, the link gives the user 30 minutes. What they set up in that
  time is kept; a user who set up nothing needs a new link.
- The user sets a password, their own or a generated one, or a passkey and
  no password. The portal doesn't let them finish without a way to sign in
  that your policy accepts, e.g. with a password alone when your policy is
  passwordless.
- At the first sign-in, the portal asks for the user's name, language, and
  time zone.

After a [lockdown](managing-domain-users.md#lockdown), the link's page is
**Reset Your Credentials** and lists the measures you applied under
**Actions taken to secure your account**, so the user knows what to set up
again.

## Backup codes

A user who sets up an authenticator app gets 10 backup codes. Each signs
in once in place of the app's code.

- The user gets an email at each use, with the number of codes left.
- The portal asks the user whether they still have their codes a year
  after they last looked at them, and when the last one is used.
- A user who lost both the app and the codes can't sign in with their
  password. They ask you, and you use **Reset Authenticator App**. See
  [When a domain user cannot sign in](when-a-user-cannot-sign-in.md).

## Devices

A user can add the browser of a phone or computer as a **device**, under
**Push Verification** on **Security & Sign-In**. A device shows sign-in
alerts, approves the user's password sign-ins, or both.

- An approval stands in for the code from the authenticator app; it is
  never a second step of its own. Only a user with the app can approve on
  a device, so a notification that doesn't arrive never locks anyone out.
- A device never approves its own sign-in.
- When the user refuses a sign-in, the portal asks their devices nothing
  for 30 minutes, emails the user, and records the attempt in the auth log.
  Whoever tried knew the password, so the user should change it.
- One browser can be a device of at most ten domain users, e.g. `info@` and
  the same person's own address.
- A device not heard from for a year is removed.

You see and delete a user's devices on their **Push Verification** tab.

Notifications go through the browser maker's push service: Google, Apple,
Mozilla, or Microsoft. The message is encrypted, so the service learns
when the portal sends one and nothing else. If you don't want that, turn
off **Notifications to Devices (Web Push)**.

:::caution[An approval isn't phishing-resistant]
A fake sign-in page can show the user the real number. The approval screen
shows the place and browser of the sign-in for that reason. A passkey is
safer, because it works only on the real site.
:::

## Removing the password

A user who signs in with a passkey can remove their password. A password
that doesn't exist can't be guessed, stolen, or leaked, which matters most
on the mail protocols, where a password needs no second step.

After the removal:

- no protocol accepts a password. Mail and file-transfer apps that use it
  stop; app passwords keep working. The portal lists the mail apps that
  used the password before it asks the user to confirm.
- every session of the user ends, webmail and connected applications
  included.
- the authenticator app and backup codes are kept, unused, until the user
  sets a password again.
- the user's **Authentication** tab shows **Passwordless (no password
  set)**, and the auth log records **Password removed**.

A user who then loses every passkey can't sign in until you use **Reset
credentials** on their page, which gives you a new setup link. See
[Manage domain users](managing-domain-users.md#reset-credentials).

:::note[The policy is a different thing]
A **Passwordless** [authentication policy](authentication-policy.md) stops
password sign-in in the browser; the password still exists, and a mail
app can use it if your policy allows. Once the user removes their
password, no protocol accepts one.
:::

## Browser verification

Before the sign-in, second-step, and **Can't sign in?** pages load, your
users may see a brief check of their browser, the same
[browser verification](../web-hosting/browser-verification.md) you can put
on a website, which keeps scripts from guessing passwords there. Your
applications' own requests to the provider never see it. Your hosting
provider turns it on or off for the whole server; there is no setting for
it in your account.

## Put your brand on the portal

The portal starts with a neutral style. Brand it under the identity
provider's **Branding** and **Style** tabs:

| Tab | What you set |
| --- | --- |
| **Branding** | A **Brand Name**, a square **Brand Image** that is also the favicon, and an optional wide **Wordmark** that replaces both in the header. Each has an optional dark-mode version. Also a **Footer** in rich text. |
| **Style** | The portal's theme: colors, fonts, and corner radius. A preview shows the result before you save. Use a preset, or pick an accent color and let the rest follow. |

These settings apply to everything the portal shows, sign-in, consent,
welcome, and self-service pages, for every user of that identity provider.
