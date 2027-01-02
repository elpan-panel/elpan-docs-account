---
title: The user security model
description: The three system users behind your account, why the web, mail, and login identities are separate, which scripts the web server refuses to run and what to do about one, which architectures the split applies to, your own /tmp, the name private.internal, and the directory layout.
sidebar:
  order: 9
---

One hosting account has **three** system users behind it. Knowing them,
and why they're separate, answers most permission questions you'll meet
on the server.

| User | Identity | What runs as it |
| --- | --- | --- |
| **`you`** | Your account username, the login user. | The [terminal](../system/terminal.md), [SSH](../system/ssh.md), [cron jobs](../system/task-scheduler.md), [app servers](app-servers.md), and [containers](../containers/index.mdx). This user owns your files. |
| **`you-www`** | The web identity. | The web server, and the PHP applications it runs from your document roots, i.e. your [direct sites](hosting-architectures.md). |
| **`you-mail`** | The mail identity. | Owns the mail storage. |

## Why the users are separate

The separation limits the damage from an attack, in two directions.

- **A compromised website can't take your account.** A web application
  served directly is the most exposed code you run: anybody can reach it,
  it often comes from a third party, and it isn't always current. It runs
  as `you-www`, so an attacker who takes it over can't change your code,
  your SSH keys, or your cron jobs, which belong to `you`. They can write
  only where [web permissions](../files/file-manager.md#web-permissions-and-the-web-root)
  let the website write.
- **Neither of those two users can touch the mail.** A mailbox holds
  password resets and private correspondence that belong to *other
  people*, your domain users. `you-mail` owns it, so neither a compromised
  website nor a program running as your login user can read or change it.
  You manage mail only through the [email pages](../email/addresses.md).

:::caution[A website can read new files in your home directory]
By default a new file can be read by the web user, wherever in your home
directory it is, so that a site works as soon as you upload it. Your
websites all run as the same web user. Give **No Permission** to what no
website needs: backups, exports, and files with passwords or API keys that
only your app servers, containers, or scripts use. Use **Web Permission** in
the [file manager](../files/file-manager.md#web-permissions-and-the-web-root),
or `chwperm n <file>` in a shell.
:::

## Where the split applies, and where it doesn't

The `you-www` boundary belongs to **direct serving**: code the web server
runs from a document root.

The [other two architectures](hosting-architectures.md), app servers and
containers, run as your **login user**. They're programs you chose to run,
not files the web server found.

:::caution[An app server has your full permissions]
Inside the account, an app server reaches everything in your home
directory, all your databases, and your crontab. Direct serving gives you
containment at the cost of flexibility; the other two give you flexibility
at the cost of containment.

Run third-party code you don't fully trust as a **direct site** behind web
permissions, or inside a **container**, where the image boundary gives the
containment. Don't run it as an app server script with your whole home
directory in reach.
:::

## Which scripts the web server runs

The web server refuses to run a script the website wrote: a PHP script or
a CGI program that the web user owns. An attacker who gets in through an
upload writes files as the web user, so what they upload stays a file. A
refused PHP script answers with the text *Security policy disallows
executing scripts uploaded by another script.*

A CGI program is also refused when the web user can change it or can write
the folder it's in, and when you don't own it. A refused CGI program
answers **500 Internal Server Error**.

A script the website wrote that you don't recognize is probably planted:
see [files the website may have planted](../files/website-scripts.md#files-the-website-may-have-planted).

:::caution[A script the website can write still runs]
A PHP script you own runs even in a folder the website can write, or when
the website can change it. Either way the website could have
[planted or changed it](../files/website-scripts.md#files-the-website-may-have-planted).
:::

So keep code read-only to the website, and let it write only where the
application keeps data:

| Folder | Web permission |
| --- | --- |
| The document root and the application's code, plugins and themes included | **Read, Execute** |
| Uploads, caches, sessions, temporary files | **Read, Write** or **Read, Write, Execute** |

For an application the panel knows, its
[**Permissions**](applications.md#permissions) tab sets this for you.

Only the script the browser asks for is checked. A file your code includes,
e.g. a compiled template in a cache folder, still loads.

## What your programs see of the server

Your websites, app servers, containers, cron jobs and shells see a file
system of your account's own:

- **`/tmp` and `/var/tmp` are yours.** No other account can read what your
  programs leave there, not even its name. Both are the same directory, and
  your websites, your shell and your app servers share it. Use
  `~/.cache/tmp` instead for what the website mustn't see.
- **`/tmp` counts in your [storage](../insights/resource-usage.md).** A file
  nothing used for 10 days is deleted from it.
- **`/home` has only your directory.** Other accounts on the server don't show.

FTP is the exception: it shows your home directory and nothing else. SFTP
shows what your shell sees.

### Your private address has a name

`private.internal` is your account's **Private IP Address**, where the ports
your containers publish answer. Write the name in your settings, not the
number: it's the same in every account and on every server, so a site you
move keeps working.

Only programs that run in your account know it. A browser doesn't, nor does
a proxy rule in `.htaccess`, which the web server itself follows: use a
**Mount Port** [mount](mounts.md) there. A container reads the address when
it starts.

## Run a command as the web user

Some commands must run *as the web user*, usually a maintenance task for a
direct site that writes the files the web app also writes. Run it as `you`
and the app can no longer overwrite those files.

**`wsudo`** exists for this:

```bash
wsudo php ~/public/example.com/maintenance.php
```

It runs the command as your `-www` companion user and nothing else: it
can't get root and can't reach another account. The
[task scheduler](../system/task-scheduler.md) examples use it too.

## Directory layout

The disk shows the same split. Your account's base directory holds these
trees:

| Directory | Owner | Contents |
| --- | --- | --- |
| `home/` | `you` | Your home directory: the document roots of your websites (under `public/…` by default), your application code, and your dotfiles. Your shell starts here, and `~` is this directory. |
| `mail/` | `you-mail` | The mailbox storage. Manage it through the email pages, not directly. |
| `log/` | — | Your web server's [logs](../insights/logs.md). |
| `private/` | the server | Your account's own `/tmp`. Your programs reach it at `/tmp`, never by this path. |
