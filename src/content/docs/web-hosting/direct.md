---
title: Direct sites
description: "Serve an application straight from a website's document root. Put PHP and assets under it and the web server runs them in place, with no process to start, supervise, or keep running."
sidebar:
  order: 2
---

A direct site is served **straight from its files**: your application is
the website's document root, PHP scripts, HTML, and assets, run in place by
the web server with no proxy in between.

There's no process to create and no separate panel page: a
[Website service](../domains-and-services/services.md) plus files under
`public/<domain>` **is** the application. WordPress and most standard PHP
software work this way. [Hosting architectures](hosting-architectures.md)
compares the three.

Two things set a direct site apart from an [app server](app-servers.md)
and a [container](../containers/index.mdx):

- **Nothing runs between requests.** The web server runs your code one
  page at a time: no process to start, no idle shutdown, no start delay.
  A direct site has no limit of its own either, so it works on every
  account.
- **The code runs as the web user,** not as you. See below.

## Where the files go

Each website's document root defaults to `public/<domain>` in your home
directory, e.g. `public/www.example.com`. You can point it somewhere else
from the website service, or with **Set as Web Root** in the file manager.

Put your files there however you like: the [file
manager](../files/file-manager.md), SFTP, SSH, the browser terminal, or the
code editor. To publish from a git repository, see [Deploy from
git](../git/deploy-from-git.md). An `index.php` or `index.html` in the document root
is the entry point. [Put a website
online](../getting-started/put-a-website-online.md) walks from a bare domain
to a live site.

If the application needs a database, create one under
[Databases](../development/databases.md) and put its credentials in the
app's configuration file. For software you upload and open in the browser,
that's usually the whole installation.

Once the files are in place, the panel recognizes WordPress, Drupal, and
others, and lists them under [Applications and updates](applications.md),
which tells you when a new version exists and can apply it for you.

## Who runs the code: the web user

A direct site runs as your **`-www` companion user**, not as your login
user. Web-facing PHP is the most exposed code you run, so a plugin an
attacker takes over can only touch what you granted to the web user.
[The user security model](user-security-model.md) has the full reasoning.

The practical result is **web permissions**. The web user can normally read
a new file and can't change it. You change that per file or folder, with the
**Web Permission** action in the file manager:

| Grant | Use it for |
| --- | --- |
| **Read, Execute** | The document root, the application's code, and anything else it reads. |
| **No Permission** | What no website should read, e.g. a password file for a script of yours. PHP runs as the web user, so a file the site's PHP reads can't have this. |
| **Read, Write** | A directory the *application* writes to: an upload folder, a cache, or `wp-content/uploads`. The website could plant a script there, so never give it to [code](user-security-model.md#which-scripts-the-web-server-runs). |

:::tip["Forbidden" after an upload]
Files that arrive with private permissions keep them: `rsync -a`, `scp -p`,
and some archives do this. Set **Read, Execute** on the site's folder and
everything below it, in the [file manager](../files/file-manager.md) or in
a shell with `chwperm -R rx ~/public/example.com`. A folder with no
`index.html` or `index.php` is forbidden too.
:::

## PHP versions and settings

You select PHP **per directory**. A handler line in the directory's
`.htaccess` pins the version for that site, and for `php` on the command
line there:

```apache
AddHandler php83 .php
```

Without it, the server's default version applies. [PHP](../development/php.md)
covers that line, the `.ini` files that hold your settings, and the
phpinfo output.

`.htaccess` also works as usual for URL rewrites (clean permalinks),
headers, and [access rules](restricting-access.md).

### `.htaccess` in a folder the website can write

The website could have written an `.htaccess` that it owns, or one in a
folder it can write, so the server reads such a file with limits. It may
restrict and redirect:

- access rules, passwords, and limits on methods;
- rewrites and redirects;
- headers, content types, and the index file (`DirectoryIndex`);
- switching `Options` off.

It may not do anything that would run a program: a handler or type for
PHP, CGI, FastCGI or server-side includes, `SetHandler` or `ForceType` with
one, `Action`, a `RewriteRule` with `[H=…]` or `[T=…]` naming one, and
switching an option on. The server leaves such a line out and reads the
rest of the file, so the site keeps working and nothing planted runs. Each
line left out is written to the site's [error log](../insights/logs.md),
with the file, the line number and the reason. A `RewriteRule` loses only
its `[H=…]` or `[T=…]` flag; the rule itself still applies.

The one handler such a file keeps is the PHP version for `.php`:
`AddHandler php83 .php` still picks PHP 8.3, since `.php` runs PHP
anyway. Any other extension on that line is left out.

:::note[Options anywhere]
Any `.htaccess` can switch options off. Your own, in a folder the website
can't write, can switch on `Indexes`, `MultiViews`, `FollowSymLinks` and
`SymLinksIfOwnerMatch`, and `ExecCGI` only on a website with
[**CGI Programs**](../domains-and-services/services.md#cgi-programs) on.
An option outside that list is left out and logged, and the rest of the
line applies: `Options All -Indexes` switches on what the site allows of
`All`, and switches `Indexes` off.
:::

The server never serves an `.htaccess` or `.user.ini` file: a request for
one gets **403 Forbidden**. Compressed and alternate database dumps
(`.sql`, `.sql.gz`, `.sql.zip`, `.sql.bz2`, `.sql.xz`, `.sql.tar.gz`,
`.dump`, `.rdb`) are also denied by default. If you intentionally publish
SQL files for download in a specific folder, re-enable them in that folder's
`.htaccess` with an explicit `<FilesMatch>` block:

```apache
<FilesMatch "(?i)\.sql(?:\.(?:gz|zip))?$">
    Require all granted
</FilesMatch>
```

### No-script folders

Upload directories never need to run PHP or CGI scripts, even if a migrated
or copied file inside them belongs to your login user. On a website's edit
page you can configure **No-Script Folders** (paths relative to the document
root, one per line). Any request for a PHP or CGI script inside those folders
returns **403 Forbidden** at the web server level and cannot be undone by an
`.htaccess` in the folder, while images, PDFs, and other assets are served
normally.

For detected applications — including WordPress (`wp-content/uploads`,
`wp-content/upgrade`), Drupal, Joomla, MediaWiki, phpBB, and PrestaShop —
the panel blocks scripts in their upload folders automatically. You can turn
**Block Scripts in Application Upload Folders** off on the website's edit
page if a site needs an exception.

:::note
TLS is the one thing you never set up. The panel
[handles](../domains-and-services/certificates.md) certificates and HTTPS
for you.
:::

## Maintenance from the command line

Some commands belong to the *application*: a CMS upgrade, a cache rebuild,
anything that writes the files the web app also writes. Run them **as the
web user**, with `wsudo`:

```bash
wsudo wp core update --path=~/public/example.com
```

:::caution[Why wsudo is necessary]
Run such a command as your login user and you own the files it creates, so
the web app can no longer overwrite them.
:::

The same goes for the app's [cron jobs](../system/task-scheduler.md): put
`wsudo` in front of the command. For WordPress, **WP-CLI** is already
installed. See [Runtimes & Tools](../development/runtimes-and-tools.md).

When something misbehaves, PHP errors and refused requests are in the
website's access and error logs. See [Logs](../insights/logs.md).

## Mixing the architectures

A direct site works alongside the other architectures on one website: the
document root serves `/`, and a [mount](mounts.md) can attach an app
server at `/api` or a container service at `/search`. The most specific
path wins, so the direct site keeps serving everything you didn't mount
over.

Software that wants a continuously running process, or comes as a
container image, no longer fits in a document root. Then move to an
[app server](app-servers.md) or a [container](../containers/index.mdx).
