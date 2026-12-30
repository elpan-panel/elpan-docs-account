---
title: "Mail clients & webmail"
description: How your domain users connect. Webmail, desktop and mobile clients that set themselves up, OAuth sign-in versus app passwords, and the manual settings.
sidebar:
  order: 6
---

Your domain users have three ways to read and send mail, all ready as soon
as a mail service exists:

- **webmail** in the browser
- **a mail client that sets itself up**
- **a mail client you set up by hand**

:::tip[Where to send a user who asks "how do I set up my mail?"]
To **Set Up a Mail App** in their
[sign-in portal](the-sign-in-portal.md), which has everything they need,
and to [Set up a mail app](docset:user/email/set-up-a-mail-app/) in the
domain user docs, which walks them through it.

In short: on an iPhone, iPad or Mac, the user downloads the Apple
configuration profile from that page in Safari and installs it. On Android,
Windows and the rest, they add an account in the mail app with their full
email address, and give it an app password from that page if it asks for
one. The app finds the servers itself.
:::

## Webmail

Webmail runs at your mail server domain, the one you chose when the
[mail service was created](../getting-started/set-up-email.md). There is
nothing to set up and no separate password.

Signing in to webmail *is* signing in to the portal, so everything from the
portal applies: two-factor authentication, passkeys, and your
authentication policy. A webmail session appears in the user's session list
like any other.

## Automatic configuration

The mail service publishes what lets a client set itself up from an email
address and a password alone:

- autoconfig, as Thunderbird uses it, at `autoconfig.example.com`
- autodiscover, as Outlook uses it, at `autodiscover.example.com`
- DNS service records pointing at the right servers and ports, including
  calendar and contact synchronization

`autoconfig.example.com` and `autodiscover.example.com` are names of their
own on this server, each with its own addresses and certificate. A client
finds the settings there whether or not the domain's website is on this
server. You can also make a website at either name: it shows your pages, and
mail clients still find their settings there.

Outlook signs in with the full email address as the user name, over SSL:
IMAP on port 993, POP3 on 995, and sending on 465. Thunderbird signs in
with a password too: the autoconfig document also holds the OAuth settings,
but Thunderbird uses OAuth only with the mail providers built into it.

Your own record at either name takes it: while the zone has your CNAME, A
or AAAA there, the panel publishes no address of its own at it, and
publishes them again when you delete yours. A CNAME to your mail server
domain, e.g. `mail.example.com`, still reaches the settings here. Pointed
anywhere else, such as `autodiscover.outlook.com` for
[Microsoft 365](../integrations/microsoft-365-hybrid.md#autodiscover-for-the-two-kinds-of-mailbox),
the name answers with whatever that server has.

:::caution[DNS hosted elsewhere: create the autoconfig and autodiscover records]
If the domain's DNS zone isn't on this panel, create the `autoconfig` and
`autodiscover` records at your DNS provider yourself: each a CNAME to your
mail server domain, e.g. `mail.example.com`. Until a name resolves here, the
panel can't get a certificate for it, and a client finds the settings only
when the domain's website is on this server, or, for Outlook, through the
`_autodiscover` record, which makes Outlook ask the user whether to trust
the server.
:::

For iOS and macOS there is an **Apple configuration profile**, a
`.mobileconfig` file the user downloads from the mail setup page. It sets
up mail, calendars, and contacts in one step, with the user's address
filled in, and leaves out what the user's Email Access Policy turns off.
A profile without the address, which the device asks for while it installs
the profile, is at `https://mail.example.com/email.mobileconfig`, on your mail
server domain.

## Two kinds of password

How a client authenticates matters more than which client it is.

| | Modern sign-in with OpenID Connect and OAuth | Traditional password authentication |
| --- | --- | --- |
| **How it works** | The client opens a browser window, and the user signs in there through the portal. | The client sends a username and password directly over IMAP, POP3, or SMTP. |
| **Does the client learn the password?** | No. | Yes. |
| **Two-factor authentication and passkeys** | Work. | Don't apply. |
| **Visibility** | The client appears under the user's connected apps, where they can revoke it. | The client doesn't appear. |
| **Examples** | A client given the values of **Manual OpenID Connect or OAuth2 Settings**. | Clients that set themselves up, Thunderbird, Outlook, and the Apple profile included. |

:::tip[On the traditional path, use an app password]
The user creates an app password in the portal, one per application,
instead of using their main password. Your
[authentication policy](managing-domain-users.md) can make this mandatory;
a user under such a policy uses the Apple profile with an app password.
:::

:::caution["My mail app refuses my password", but webmail works]
Almost always this: the user's policy doesn't accept the main password over
the mail protocols, so the app needs an app password. The mail setup page
tells the user so.
:::

## Manual settings

For clients that neither set themselves up nor support OAuth, the mail
setup page lists the values with a copy button for each. The username is
always the full email address; the password is the user's main password or
an app password, as the policy decides.

| Protocol | Server | Port |
| --- | --- | --- |
| SMTP, to send mail | your mail server domain | 587 with STARTTLS, or 465 with SSL/TLS |
| IMAP, recommended | your mail server domain | 993 with SSL/TLS, or 143 with STARTTLS |
| POP3 | your mail server domain | 995 with SSL/TLS, or 110 with STARTTLS |
| Contacts, with CardDAV | `https://<mail server>/dav` | 443 |
| Calendar, with CalDAV | `https://<mail server>/dav` | 443 |

- The server offers no unencrypted connection. On a STARTTLS port, the
  client has to make the upgrade.
- A POP3 client usually removes mail from the server once it has
  downloaded it, depending on its settings, so IMAP is the right default
  for anyone with more than one device.

### Manual OpenID Connect or OAuth2 settings

For a client that supports OAuth2 but can't find the settings by itself,
**Manual OpenID Connect or OAuth2 Settings** on the mail setup page holds
the values for its advanced settings. They work for full OpenID Connect and
for the OAuth2-only support many email applications have.

| Value | What to give the client |
| --- | --- |
| **Client ID** | The value on the page. |
| **Client secret** | None. Leave it empty; the client is a public application and has no secret. |
| **Authorization endpoint** and **Token endpoint** | The values on the page. |
| **Scopes** | The values on the page, separated by spaces. If the client asks for one scope per service, give only the ones it needs. |
| **Redirect URI** | `http://127.0.0.1/`, or empty if the client supplies its own. The client picks the port. An IPv6 client can use `http://[::1]/`. |
| **Use PKCE** | Yes. PKCE is required, because the client has no secret. |
| **Use system web browser** | Yes, where the client offers the choice. The browser then keeps the user signed in, and a passkey or security key works. |
| **Issuer** and **Discovery URL** | The values on the page. Some clients ask only for the discovery URL and find the endpoints themselves. |

The SASL mechanism is **XOAUTH2** or **OAUTHBEARER**, for SMTP, IMAP, and
POP3 alike. The page names it beside each protocol.

## AI apps

A user can also connect their mailbox to Claude, ChatGPT, or another AI
app, from **Settings** → **AI apps** in webmail or at
`https://<mail server>/mcp`. See
[Connect a mailbox to an AI app](../ai/connect-a-mailbox.md).

## When a connection doesn't work

The [Email Access Log](../email/email-traffic-log.md) records the networks,
protocols, and app passwords each mailbox was accessed from. Look there
when you're not sure *as which user* a client connects, or when you suspect
a credential is used from somewhere it shouldn't be.

:::note
You can turn off a protocol for one domain user. See
[Addresses](../email/addresses.md). A client that fails on POP3
alone may be hitting that policy.
:::
