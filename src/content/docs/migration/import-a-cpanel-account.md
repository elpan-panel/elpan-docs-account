---
title: Import a cPanel account
description: Bring a cPanel account into your account from its full backup with elpan-migrate. What you need, inspecting the backup, converting it, importing and activating, what comes across and how it lands, a domain whose mail is elsewhere, what stays behind, and what to finish afterwards.
sidebar:
  order: 6
---

A cPanel account's full backup becomes a file that `import` takes like an
[exported domain](export-a-domain-to-a-file.md): its domains, websites,
mailboxes with their passwords, forwarders, databases and home directory
arrive in your account. [elpan-migrate](elpan-migrate.md) reads only the
backup. It never connects to the cPanel server, so the old host has no
part in it.

:::note[This needs the command line]
You run `elpan-migrate` on your own computer or another machine. If that isn't
for you, ask your hosting provider to do the import, or a developer you work
with.
:::

```
elpan-migrate cpanel inspect cpmove-tambora.tar.gz
elpan-migrate cpanel convert cpmove-tambora.tar.gz tambora.zip
elpan-migrate import tambora.zip control.srv1.siargao-systems.test
elpan-migrate activate tambora.zip control.srv1.siargao-systems.test
```

## What you need

- **The full backup of the cPanel account**: `cpmove-tambora.tar.gz` (or
  `.tar`) as your old host makes it in WHM, or the one you download in
  cPanel under **Backup** › **Download a Full Account Backup**. cPanel's
  partial backups (the home directory, a database, the forwarders) aren't
  enough.
- **An account here that can receive domains**: the conditions of a move
  ([Who can move a domain](move-a-domain.md#who-can-move-a-domain)), with
  room under its domain limit for every domain of the backup, and storage
  for its mail, files and databases.
- **elpan-migrate** on a machine that holds the backup
  ([Get it](elpan-migrate.md#get-it)). From the container image, mount the
  folder with the backup at `/work`.

## Inspect the backup

```
elpan-migrate cpanel inspect cpmove-tambora.tar.gz
```

`cpanel inspect` writes nothing. It lists what the backup holds and what
the import would do with each thing: every domain with its websites,
mailboxes, forwarders, certificate and databases, then the warnings, then
what stays behind and why. Read the warnings before you go on: a domain
whose [mail is elsewhere](#a-domain-whose-mail-is-elsewhere), a PHP version
Elpan doesn't have, a database that can't come, a backup made
without its home directory or its mail. `elpan-migrate --json cpanel
inspect` gives the same as JSON.

## Convert it

```
elpan-migrate cpanel convert cpmove-tambora.tar.gz tambora.zip
```

`cpanel convert` writes the file that `import` takes. It reads the backup
twice and unpacks nothing to disk, so the machine needs room for the new
file only. It doesn't overwrite a file that exists.

:::caution[The file holds the credentials unencrypted]
The mailboxes' password hashes and the databases' passwords are in the
file as they were in the backup, and `import` asks for no passphrase. Keep
the file as you keep the backup, and delete both once the import is done.
:::

## Import and activate

The import is the [import of an exported domain](export-a-domain-to-a-file.md#import),
under a **Receive domains into this account** [approval](approve-a-move.md):
for each domain it prints a TXT record, `_elpan-verify.example.com`, to
publish where the domain's DNS is now, waits until this server sees it, and
fills an inactive copy. When the cPanel server hosts the DNS, add the record
in cPanel's **Zone Editor**: keep the cPanel account until every domain is
imported.

Then `activate`, or **Activate** on the **Domains** page, and point the DNS
here ([The DNS afterwards](#the-dns-afterwards)).

The backup is a snapshot: mail that reaches the cPanel server after it was
made stays there. Make the backup shortly before you change the DNS, and
look in the old mailboxes once the DNS points here.

## What comes across

| From cPanel | In your account |
| --- | --- |
| The main domain, addon domains, subdomains with a zone of their own | A domain each, with its zone and the records you made: TXT, CNAME, SRV, CAA, addresses that aren't the old server's, MX that point elsewhere. The records this server makes itself (SOA, NS, the website's and mail's records, SPF, DKIM, autodiscover) and cPanel's own (`cpanel.`, `webmail.`, `_cpanel-dcv…`) are left out. |
| Document roots, subdomains, parked and addon domains in the same domain | A website with the same document root, e.g. `~/public_html`, and its aliases. |
| A wildcard (`*.example.com`) that served the same files as `example.com` | The website `example.com` set to [Serve every subdomain](../domains-and-services/services.md#subdomains). |
| The PHP version of each site | An `AddHandler` line in the document root's `.htaccess` ([PHP](../development/php.md#choose-the-version-for-a-site)), with cPanel's handler lines removed. A version other than 5.6, 7.4 and 8.0 to 8.6 gets the next newer one, with a warning. Versions before 8.3 are an option of the server: where the one named is missing, the site shows an error page until the administrator adds it or you name another. |
| Mail accounts | Mailboxes with their [password](#mailbox-passwords), quota and suspension, and their mail with its folders. Each message keeps its IMAP UID, so IMAP apps don't download it again ([POP3 apps do](#mail-apps-after-the-move)). |
| Forwarders | Forwarders. One that fails with a message (`:fail:`) becomes a [rejector](../email/addresses.md#rejector) with that message. |
| MySQL databases | MariaDB databases, [renamed after your account](#databases). |
| A valid SSL certificate | The certificate with its key. An expired one stays behind, and this server orders its own. |
| The folders of the home directory | Folders at the same path in your home, so `public_html` stays `public_html`. Not cPanel's own (`mail`, `etc`, `ssl`, `tmp`, `logs`, `.cpanel` and the like). |

On cPanel, PHP ran as the account and could write anywhere in it. Here it
runs as the [web user](../web-hosting/direct.md#who-runs-the-code-the-web-user),
so the import sets the [web permissions](../web-hosting/user-security-model.md):
in a document root, the files and folders are yours, readable by the web
user, except the folders a website writes, which the web user can write,
with everything below them. Those are the folders cPanel's web server
created, and the ones named `uploads`, `upload`, `cache`, `tmp`, `upgrade`
or `wflogs`. The directories above a document root are readable by the web
user; everything else is yours alone.

A script in one of those writable folders is imported as the website's, so
it [doesn't run](../web-hosting/user-security-model.md#which-scripts-the-web-server-runs),
and `cpanel convert` lists it. On cPanel, anything an attacker uploaded
would be there, so check each one: see
[files the website may have planted](../files/website-scripts.md#files-the-website-may-have-planted).

:::caution[An application that writes elsewhere]
An application that writes outside those folders fails there after the
import. Make that folder writable: with **Permissions** for an
[application the panel knows](../web-hosting/applications.md#permissions),
else with its web permission in the [file manager](../files/file-manager.md#web-permissions-and-the-web-root).
:::

### Mailbox passwords

Your domain users keep their cPanel passwords, for webmail, the sign-in
portal and their mail apps: nobody resets anything. cPanel stores a
password as a SHA-512, SHA-256 or MD5 crypt hash, and the panel takes it
as it is.

A mail account with no password in the backup, or one stored another way,
arrives without a password: give its user a setup link with
[Reset credentials](../domain-users/managing-domain-users.md#reset-credentials).

### Mail apps after the move

Tell your domain users about two things that look like a fault of the
import and aren't:

- **An app that uses POP3 downloads all mail once more.** The identifiers
  POP3 apps know messages by change with the server. If the app keeps its own
  copy of old mail, the user sees each message twice.
- **An app with the folder prefix `INBOX.` shows no folders.** cPanel puts
  every folder under `INBOX.`; this server doesn't. Empty the setting in
  the app: it's called **IMAP Path Prefix**, **Root folder path** or
  **IMAP server directory**.

### Databases

A database is named after your account, as in a
[move](move-a-domain.md#databases-get-a-new-name): `tambora_shop` becomes
`sumba_shop`, in lowercase, with the login `sumba_shop` and the host
`sumba_shop.db.internal`. Two databases whose names differ only in case
can't both come.

The settings files the tool recognizes (WordPress `wp-config.php`, `.env`,
Joomla `configuration.php`, Drupal `settings.php`, Nextcloud
`config/config.php`, Magento `app/etc/env.php`, PrestaShop
`app/config/parameters.php`) get the new name, login and host, and the
home directory's new path. A host of `localhost`, `127.0.0.1` or `[::1]`,
with a port or the old server's socket, becomes the database's host.

The password comes from a WordPress, `.env` or Joomla settings file that
names the database with a password matching the database user's. A
password this server doesn't take for a database (it takes letters and
digits) is replaced by a new one, written into the files that had the old
one. Otherwise the database gets a new password that no file has yet:
[finish it with the AI Assistant](#finish-up).

## A domain whose mail is elsewhere

A domain whose mail cPanel didn't deliver, with **Email Routing** set to a
remote or backup mail exchanger, or set to detect it with every MX
elsewhere (Microsoft 365, Google Workspace, Zoho), comes without a
**Mail** service: its MX and SPF records are kept, and mail goes on
arriving where it does now.

Its cPanel mailboxes aren't imported, and `cpanel inspect` says how many
and how many messages they hold. Mail in them stays on the cPanel server:
if you want it, move it to your mail provider yourself before the cPanel
account is closed.

To receive the domain's mail here later, add a **Mail Server** and a
**Mail** service to it ([Services](../domains-and-services/services.md)). The Mail service's MX
records then stand beside the ones you kept: remove those when the mail
moves here.

## What stays behind

`cpanel inspect` lists each of these that the backup has:

| What | Why |
| --- | --- |
| A wildcard (`*.example.com`) that served files of its own, or one with no website for `example.com` | A website serves its subdomains from its own files ([Serve every subdomain](../domains-and-services/services.md#subdomains)): turn that on if those files will do, or add the names one by one. |
| An alias in another domain | Add it to that domain as a website alias. |
| The default address | There's [no catch-all](../email/relay-to-your-own-server.md#why-we-dont-offer-a-catch-all): mail to an address that doesn't exist is refused. |
| A forwarder that pipes to a program | Never imported. |
| A forwarder on an address that is also a mailbox | Not imported. |
| A mailbox in mdbox format | Made without its mail; only Maildir mail comes. |
| The account's default mailbox | Every mailbox here has an address. |
| A database whose name doesn't begin with the cPanel username and `_` | A database is named after the account. |
| PostgreSQL databases, Mailman lists | Not imported. |
| Password-protected directories' users (`~/.htpasswds`) | Hidden folders and files at the top of the home don't come; see [Finish up](#finish-up). |
| Cron jobs | Add them in [Task Scheduler](../system/task-scheduler.md): their paths name the old home and cPanel's PHP. |
| FTP and Web Disk users, filters, autoresponders, calendars and contacts, webmail's settings and address books | Not imported. |
| The account's password, API tokens, second factor, reseller data, logs and statistics | Your account has its own. |

## Finish up

The tool lists, after the import, every file that still names an old
database, login, host or home path, and its report names each database
that got a new password no file has. Settings files the tool can't read
safely, such as an application's own `config.php`, are where the
[AI Assistant](../ai/ai-assistant.md) does better: ask it, after
activating, to find the files that use a database and put in the new
name, login, host and password from the database's page. Check what it
proposes before you approve.

Ask it, too, to protect again the directories that were password-protected
on cPanel, or put them behind a sign-in with
[Restrict access](../web-hosting/restricting-access.md).

## The DNS afterwards

Each domain's zone is served by this server, as a zone
[added](../domains-and-services/add-a-domain.md#once-the-domain-is-added) here is. Change the
domain's name servers at the registrar to this server's, from the zone's
**Delegation** tab, or keep the DNS where it is and copy the records
there ([If your DNS is hosted elsewhere](../getting-started/dns-is-managed-for-you.md#if-your-dns-is-hosted-elsewhere)).

The zone comes unsigned. Once the registrar names this server's name
servers, you can turn [DNSSEC](../domains-and-services/dns-records.md#dnssec) on and give the
registrar its DS record.

:::danger[A DS record from cPanel]
If the domain was signed with DNSSEC on cPanel, have its DS record removed
at the registrar and wait until it has expired from caches, often a day,
before you change the name servers. A DS record left there makes every
resolver that validates DNSSEC refuse the unsigned zone, and the domain
stops resolving for them.
:::

Close the cPanel account once the domains work here and the DNS points
away from it.
