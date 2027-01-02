---
title: Services
description: Attaching websites, mail, identity providers, git servers, Matrix servers, and dynamic hosts to your domains. The service types, the website and mail settings, website preview URLs, and what a removal does.
sidebar:
  order: 2
---

**Services** is where a domain gets its capabilities. Select one of your
**DNS zones**, and the page lists the domains in it with the services
attached to each.

Every zone arrives ready to use, with:

- a **Website** and a **Mail** service on the zone's own domain, the
  website also serving `www.<domain>`
- a **Mail Server** on `mail.<domain>`
- an **Identity Provider** on `accounts.<domain>`

The `mail.` and `accounts.` names are only the defaults: you can create a
Mail Server or an Identity Provider on another hostname. Where these docs
say `mail.<domain>` or `accounts.<domain>`, use yours.

So the common cases need nothing new here: you can put content on your site
and create domain users immediately.

You create a service to go beyond that starter set, usually on a subdomain,
e.g. a site on `shop.<domain>` or mail on `team.<domain>`. Adding anything
new is always **creating a service on a domain**; the domain itself is
created with it if it doesn't exist yet.
[Domains, zones, and services](introduction.md) explains the model.

:::note
A zone isn't created or deleted here: it comes and goes with its domain, on
**Domains**. See [Add a domain](add-a-domain.md) and
[Remove a domain](remove-a-domain.md).
:::

## Service types

| Type | What it does |
| --- | --- |
| **Website** | Hosts a website on a domain. Type the name relative to the zone: `shop`, or `@` for the zone's own domain. The site then exists, with DNS pointing at the server and automatic [HTTPS](certificates.md). |
| **Website Alias** | Makes another domain serve an existing website, e.g. `store.example.com` as an alias of `shop.example.com`. An alias shares its target's files and settings. For `www`, use the website's [Subdomains](#subdomains) setting instead. |
| **Mail** | Lets the domain send and receive mail. The panel [generates](../getting-started/dns-is-managed-for-you.md) the MX, SPF, DKIM, and DMARC records, and you can then create [domain addresses](../email/addresses.md). |
| **Mail Server** | The access side of email: webmail and client connections. Each Mail service names the Mail Server its users connect through. Most zones have one. |
| **Identity Provider** | An OpenID Connect provider on your domain: the sign-in portal of your [domain users](../domain-users/index.md), and their [single sign-on into apps](../identity-provider/index.md). Each website names the identity provider it authenticates against. |
| **Git Server** | Git repositories with issues and pull requests, for the members of the groups you choose. See [Host a git server](../git/git-server.md). |
| **Matrix Server** | Chat for the users of a domain that has a Mail service, with each other and with people on other Matrix servers. See [Matrix service](../domain-users/matrix-server.md). |
| **Dynamic Host** | A name whose address a device keeps up to date, e.g. a router on a line whose address changes. See [Dynamic hosts](dynamic-hosts.md). |

## Website settings

A website's settings are on its **General** tab.

### Document Root

The folder the site serves to visitors, relative to your home directory,
default `public/<domain>`; you can point it anywhere inside your home
directory. **Set as Web Root** in the
[file manager](../files/file-manager.md) does the same from the other end.

:::caution
The web server also needs [read permission](../files/file-manager.md) on
the files.
:::

Mounts add app servers, forwarded ports, and extra directories to a site.
See [Mounts](../web-hosting/mounts.md).

### Subdomains

**Subdomains** says which names under the website's own it also serves,
with the same files, settings, and sign-in:

| Value | `example.com` also answers for |
| --- | --- |
| **No subdomains** | Nothing else. |
| **Also serve www** | `www.example.com`. |
| **Serve every subdomain** | `www.example.com`, `shop.example.com`, and every other name one label below it. |

For the names it adds, the panel publishes the DNS records when it holds
the zone. `www.example.com` gets a certificate of its own, so a certificate
for `example.com` doesn't have to name it (see
[Which certificate a name gets](certificates.md#which-certificate-a-name-gets));
**Hosts Certificate Status** lists it as "www of example.com". The wildcard
of **Serve every subdomain** is covered by the website's own certificate.
The website a new zone comes with is set to **Also serve www**; a website
you create starts at **No subdomains**.

The more specific name always wins. A website or alias of its own on
`www.example.com` serves that name while it exists, whichever of the two
you create first, and `example.com` keeps its setting: when you remove the
other one, `example.com` serves `www` again with nothing to change. The
website's page says when another site serves its `www`, and the form for a
new website says so too. In the same way, a site of its own on
`shop.example.com` wins over **Serve every subdomain**, which keeps the
other names.

:::caution[DNS hosted elsewhere: create the www record]
If the domain's DNS zone isn't on this panel, create the `www` record at
your DNS provider yourself, pointing at this server; the edit page reminds
you. Until `www` resolves here, the panel can't get a certificate for it, so
`https://www.example.com` shows a certificate warning; `example.com` isn't
affected. The certificate for `www` follows once the name resolves.
:::

#### Serve every subdomain

When you select **Serve every subdomain**, the panel:

- serves `*.<domain>` on the same website
- generates the wildcard DNS records for the name
- asks for a certificate that covers `<domain>` and `*.<domain>`

:::note[One label only]
The wildcard covers one label: `shop.example.com` is served,
`a.b.example.com` isn't, and the server answers it with status code 421.
:::

:::caution[The panel must hold the DNS zone]
If the domain's DNS zone isn't on this panel, create the wildcard DNS
record at your DNS provider yourself. The panel also can't ask for a
wildcard certificate for a zone it doesn't hold, so the subdomains show a
certificate warning. The edit page says so when it applies.
:::

### HTTPS

The **HTTPS** setting says how strictly the site insists on HTTPS.

| Value | What visitors get |
| --- | --- |
| **HTTP and HTTPS** | Each visitor gets the address they asked for. Use this if part of the site must stay available over plain HTTP. |
| **HTTPS only** | A visitor who asks for `http://` is sent to `https://`. The panel also publishes an HTTPS record in DNS, so a browser goes straight to `https://` and the first plain-HTTP request never happens. |
| **HTTPS only, with HSTS** | The same, and the site asks each browser to remember it for 180 days. |

Every website is served over HTTP/1.1 and HTTP/2, and on most servers over
HTTP/3 too, with nothing to set: where the server offers HTTP/3, a browser
that supports it uses it. Your provider can tell you whether yours does.

:::danger[HSTS cannot be withdrawn]
A browser that has kept the HSTS answer refuses plain HTTP for this
address, and won't let the visitor continue past a certificate warning, for
the full 180 days, whatever you change here afterwards. Select this value
once the site is finished and its certificate is correct.
:::

### CGI Programs

**CGI Programs** lets the website run `.cgi` and `.fcgi` files as
programs, and use `index.cgi` as its index page. It's off by default: such
a file then answers **403 Forbidden**, and its source isn't shown.

A program runs as the [web user](../web-hosting/user-security-model.md),
with everything that user can reach, so turn it on only for a website that
uses CGI. Keep the programs
[read-only to the website](../web-hosting/user-security-model.md#which-scripts-the-web-server-runs):
a program the website owns, can change, or whose folder it can write is
refused, and answers **500 Internal Server Error**.

### Form messages go to

The mailbox that gets what visitors send through the website's [contact
form](../web-hosting/contact-forms.md): one of your mailboxes, or your
[System Mailbox](../email/system-mailbox.md). Left at the default, it's
the first of your mailboxes on the website's domain, or the System
Mailbox when the domain has none; the setting shows which address that
is. It's for a form that posts to the server, such as the one AI Site
Builder makes. A form with its own handler, such as a WordPress plugin's,
doesn't use it.

### Preview URL

When the server's automatic preview domain is enabled, each website has a
**Preview URL** on its **General** tab, an address of its own on the
server's preview domain.

Use it to open and test the website over HTTPS before pointing your
domain's DNS to this server, e.g. while building a site or migrating from
another host. Anyone with the address can open it without signing in; the
address is long and random so it isn't guessed, and every response sets
`noindex` so search engines don't list it. If no preview URL is shown, the
server's preview domain isn't ready yet or the server is on a trial license
without previews enabled; ask your provider.

:::note[Applications with a fixed domain]
A CMS configured with a fixed site address (such as WordPress) may
redirect visitors from the preview URL to its configured domain. Test
those using a local hosts entry or by updating the application's site URL
temporarily.
:::

## Mail settings

The Mail service carries the mail policy for the whole domain:

| Setting | What it controls |
| --- | --- |
| **Sender Verification** | Your SPF, DKIM, and DMARC policies, and MTA-STS: senders must reach your mail server over a verified encrypted connection. The defaults are strict: DMARC refuses mail that fails, and MTA-STS is on. See [Sender verification](../email/sender-verification.md) for what each means and when to relax them. |
| **Spam Score Threshold** | The domain default, 6.0 until you change it; a mailbox can override it. See [Spam filter](../email/spam-filter.md). |
| **Sign-in and access policies** | Password rules and default protocol access for the domain's users. Per-user overrides: [Manage domain users](../domain-users/managing-domain-users.md). |
| **Incoming and outgoing mail gateways** | Route mail through an external filtering service or a smarthost. On the **Mail Routing** tab. |
| **Relay to your own server** | The panel accepts the domain's mail here and passes it to a mail server you run, for an individual mailbox, a relay-only address, or every mailbox on the domain. On the **Mail Routing** tab. See [Relay to your own server](../email/relay-to-your-own-server.md). |

The Mail service divides these over four tabs: **Sender Verification**,
**Mail Routing**, **Authentication**, and **Account Policy**.
**Mail Routing** shows every hop a message takes before and after the panel
accepts it, in one picture.

:::note[What a gateway changes]
A gateway replaces the generated MX or SPF records with the provider's. An
outgoing gateway can also carry SASL credentials and the provider's DKIM
key, so authentication still passes.
:::

## Mail Server settings

Beside its identity provider and display names, a Mail Server's
**General** tab says whether your domain users can connect their mailboxes
on it to AI apps: **AI apps can read mailboxes**, on by default, and
**AI apps can send mail**, off by default. See
[Connect a mailbox to an AI app](../ai/connect-a-mailbox.md#your-switches).

## Remove a service

A deleted service stops immediately. Three guards apply:

- You can't delete the **zone** service itself: it goes with the whole
  domain, by [Remove a domain](remove-a-domain.md).
- You can't remove a **Mail** service while domain addresses still exist on
  the domain. Remove or move them first.
- Nor while the domain has a **Matrix Server**, whose users are the mail
  domain's. Delete that first.

:::tip
Deleting a Website leaves its files in your home directory. Only the
serving stops.
:::

:::danger[A git server's repositories go with it]
Deleting a Git Server deletes every repository on it. See
[Backup and removal](../git/git-server.md#backup-and-removal).
A Matrix server takes [its conversations](../domain-users/matrix-server.md#backup-and-removal)
with it in the same way.
:::
